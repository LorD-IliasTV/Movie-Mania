import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgIcon } from '@ng-icons/core';
import { forkJoin } from 'rxjs';
import { MovieService } from '../../services/movie.service';
import { HistoryService } from '../../services/history.service';
import { MovieDetail } from '../../models/movie.model';
import { TruncatePipe } from '../../pipes/truncate.pipe';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, TruncatePipe, NgIcon],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  private movieService = inject(MovieService);
  private historyService = inject(HistoryService);
  private router = inject(Router);

  trending = signal<MovieDetail[]>([]);
  loading = signal(true);
  searchQuery = '';
  recentlyViewed = this.historyService.recentlyViewed;

  ngOnInit() {
    const ids = this.movieService.getTrendingIds();
    forkJoin(ids.map(id => this.movieService.getMovieById(id))).subscribe({
      next: (movies) => { this.trending.set(movies.filter(m => m.Response !== 'False')); this.loading.set(false); },
      error: () => this.loading.set(false)
    });
  }

  onSearch() {
    if (this.searchQuery.trim()) {
      this.router.navigate(['/search'], { queryParams: { q: this.searchQuery.trim() } });
    }
  }
}
