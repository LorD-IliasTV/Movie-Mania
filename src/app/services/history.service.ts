import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class HistoryService {
  private searchKey = 'cinesearch_history';
  private viewedKey = 'cinesearch_viewed';

  searchHistory = signal<string[]>(this.loadSearches());
  recentlyViewed = signal<{id:string, title:string, poster:string}[]>(this.loadViewed());

  private loadSearches(): string[] {
    try { return JSON.parse(localStorage.getItem(this.searchKey) || '[]'); }
    catch { return []; }
  }

  private loadViewed(): {id:string, title:string, poster:string}[] {
    try { return JSON.parse(localStorage.getItem(this.viewedKey) || '[]'); }
    catch { return []; }
  }

  addSearch(query: string) {
    if (!query.trim()) return;
    this.searchHistory.update(h => {
      const filtered = h.filter(q => q !== query);
      const updated = [query, ...filtered].slice(0, 10);
      localStorage.setItem(this.searchKey, JSON.stringify(updated));
      return updated;
    });
  }

  addViewed(movie: {id:string, title:string, poster:string}) {
    this.recentlyViewed.update(v => {
      const filtered = v.filter(m => m.id !== movie.id);
      const updated = [movie, ...filtered].slice(0, 8);
      localStorage.setItem(this.viewedKey, JSON.stringify(updated));
      return updated;
    });
  }

  clearHistory() {
    this.searchHistory.set([]);
    localStorage.removeItem(this.searchKey);
  }
}
