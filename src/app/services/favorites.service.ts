import { Injectable, signal } from '@angular/core';
import { MovieDetail } from '../models/movie.model';

@Injectable({ providedIn: 'root' })
export class FavoritesService {
  private storageKey = 'cinesearch_favorites';
  favorites = signal<MovieDetail[]>(this.load());

  private load(): MovieDetail[] {
    try { return JSON.parse(localStorage.getItem(this.storageKey) || '[]'); }
    catch { return []; }
  }

  private save() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.favorites()));
  }

  add(movie: MovieDetail) {
    if (!this.isFavorite(movie.imdbID)) {
      this.favorites.update(f => [...f, movie]);
      this.save();
    }
  }

  remove(id: string) {
    this.favorites.update(f => f.filter(m => m.imdbID !== id));
    this.save();
  }

  toggle(movie: MovieDetail) {
    this.isFavorite(movie.imdbID) ? this.remove(movie.imdbID) : this.add(movie);
  }

  isFavorite(id: string): boolean {
    return this.favorites().some(m => m.imdbID === id);
  }
}
