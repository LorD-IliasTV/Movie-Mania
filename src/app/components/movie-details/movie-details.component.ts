import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NgIcon } from '@ng-icons/core';
import { MovieService } from '../../services/movie.service';
import { FavoritesService } from '../../services/favorites.service';
import { HistoryService } from '../../services/history.service';
import { MovieDetail } from '../../models/movie.model';
import { StarRatingPipe } from '../../pipes/star-rating.pipe';

@Component({
  selector: 'app-movie-details',
  standalone: true,
  imports: [CommonModule, RouterLink, StarRatingPipe, NgIcon],
  templateUrl: './movie-details.component.html',
  styleUrls: ['./movie-details.component.css']
})
export class MovieDetailsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private movieService = inject(MovieService);
  private favoritesService = inject(FavoritesService);
  private historyService = inject(HistoryService);

  movie = signal<MovieDetail | null>(null);
  loading = signal(true);
  error = signal('');
  favorited = signal(false);

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.loading.set(true);
      this.movieService.getMovieById(params['id']).subscribe({
        next: (m) => {
          this.movie.set(m);
          this.loading.set(false);
          this.favorited.set(this.favoritesService.isFavorite(m.imdbID));
          this.historyService.addViewed({ id: m.imdbID, title: m.Title, poster: m.Poster });
        },
        error: () => { this.error.set('Could not load movie.'); this.loading.set(false); }
      });
    });
  }

  toggleFavorite() {
    const m = this.movie();
    if (!m) return;
    this.favoritesService.toggle(m);
    this.favorited.set(this.favoritesService.isFavorite(m.imdbID));
  }

  openTrailer() {
    const m = this.movie();
    if (m) window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(m.Title + ' ' + m.Year + ' official trailer')}`, '_blank');
  }

  getGenres(): string[] { return this.movie()?.Genre?.split(', ') || []; }
  getActors(): string[] { return this.movie()?.Actors?.split(', ') || []; }
}
