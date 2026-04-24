import { Component, inject, OnInit, OnDestroy, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgIcon } from '@ng-icons/core';
import { Subject, debounceTime, distinctUntilChanged, switchMap, of } from 'rxjs';
import { MovieService } from '../../services/movie.service';
import { HistoryService } from '../../services/history.service';
import { MovieSummary, SearchResponse } from '../../models/movie.model';
import { TruncatePipe } from '../../pipes/truncate.pipe';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, TruncatePipe, NgIcon],
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css']
})
export class SearchComponent implements OnInit, OnDestroy {
  private movieService = inject(MovieService);
  private historyService = inject(HistoryService);
  private route = inject(ActivatedRoute);

  query = '';
  results = signal<MovieSummary[]>([]);
  suggestions = signal<MovieSummary[]>([]);
  loading = signal(false);
  error = signal('');
  totalResults = signal(0);
  currentPage = signal(1);
  showSuggestions = signal(false);
  selectedType = signal('');
  searchHistory = this.historyService.searchHistory;

  private searchSubject = new Subject<string>();
  private suggestSubject = new Subject<string>();
  private destroy$ = new Subject<void>();

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      if (params['q']) { this.query = params['q']; this.doSearch(1); }
    });
    this.searchSubject.pipe(debounceTime(500), distinctUntilChanged())
      .subscribe(q => { if (q.trim().length >= 2) this.doSearch(1); else this.results.set([]); });
    this.suggestSubject.pipe(
      debounceTime(300), distinctUntilChanged(),
      switchMap(q => q.length >= 2 ? this.movieService.getSuggestions(q) : of({ Search: [], Response: 'False', totalResults: '0' } as SearchResponse))
    ).subscribe(res => this.suggestions.set(res.Search?.slice(0, 5) || []));
  }

  onInput() { this.searchSubject.next(this.query); this.suggestSubject.next(this.query); this.showSuggestions.set(true); }

  doSearch(page: number) {
    if (!this.query.trim()) return;
    this.loading.set(true); this.error.set(''); this.currentPage.set(page); this.showSuggestions.set(false);
    this.historyService.addSearch(this.query.trim());
    this.movieService.searchMovies(this.query, page, this.selectedType()).subscribe({
      next: (res: SearchResponse) => {
        if (res.Response === 'True') { this.results.set(res.Search || []); this.totalResults.set(parseInt(res.totalResults) || 0); }
        else { this.results.set([]); this.error.set(res.Error || 'No results found'); }
        this.loading.set(false);
      },
      error: () => { this.error.set('Network error. Please try again.'); this.loading.set(false); }
    });
  }

  selectSuggestion(title: string) { this.query = title; this.showSuggestions.set(false); this.doSearch(1); }
  get totalPages() { return Math.ceil(this.totalResults() / 10); }
  prevPage() { if (this.currentPage() > 1) this.doSearch(this.currentPage() - 1); }
  nextPage() { if (this.currentPage() < this.totalPages) this.doSearch(this.currentPage() + 1); }
  clearHistory() { this.historyService.clearHistory(); }
  applyHistory(q: string) { this.query = q; this.doSearch(1); }
  onTypeChange() { if (this.query) this.doSearch(1); }
  ngOnDestroy() { this.destroy$.next(); this.destroy$.complete(); }
}
