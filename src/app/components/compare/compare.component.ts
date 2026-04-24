import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgIcon } from '@ng-icons/core';
import { MovieService } from '../../services/movie.service';
import { MovieDetail } from '../../models/movie.model';
import { StarRatingPipe } from '../../pipes/star-rating.pipe';

@Component({
  selector: 'app-compare',
  standalone: true,
  imports: [CommonModule, FormsModule, StarRatingPipe, NgIcon],
  templateUrl: './compare.component.html',
  styleUrls: ['./compare.component.css']
})
export class CompareComponent {
  private movieService = inject(MovieService);
  query1 = ''; query2 = '';
  movie1 = signal<MovieDetail | null>(null);
  movie2 = signal<MovieDetail | null>(null);
  loading1 = signal(false); loading2 = signal(false);
  error1 = signal(''); error2 = signal('');

  search(side: 1 | 2) {
    const q = side === 1 ? this.query1 : this.query2;
    if (!q.trim()) return;
    if (side === 1) { this.loading1.set(true); this.error1.set(''); }
    else { this.loading2.set(true); this.error2.set(''); }

    this.movieService.searchMovies(q, 1).subscribe(res => {
      if (res.Response === 'True' && res.Search?.length > 0) {
        this.movieService.getMovieById(res.Search[0].imdbID).subscribe(detail => {
          if (side === 1) { this.movie1.set(detail); this.loading1.set(false); }
          else { this.movie2.set(detail); this.loading2.set(false); }
        });
      } else {
        if (side === 1) { this.error1.set('Movie not found'); this.loading1.set(false); }
        else { this.error2.set('Movie not found'); this.loading2.set(false); }
      }
    });
  }

  getRating(movie: MovieDetail | null): number {
    return movie ? parseFloat(movie.imdbRating) || 0 : 0;
  }

  isWinner(side: 1 | 2): boolean {
    const r1 = this.getRating(this.movie1()), r2 = this.getRating(this.movie2());
    if (!this.movie1() || !this.movie2() || r1 === r2) return false;
    return side === 1 ? r1 > r2 : r2 > r1;
  }

  isTie(): boolean {
    const m1 = this.movie1(), m2 = this.movie2();
    return !!(m1 && m2 && this.getRating(m1) === this.getRating(m2));
  }
}
