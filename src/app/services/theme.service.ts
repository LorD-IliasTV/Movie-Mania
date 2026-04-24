import { Injectable, signal } from '@angular/core';
import { Theme } from '../models/movie.model';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private storageKey = 'cinesearch_theme';
  currentTheme = signal<Theme>((localStorage.getItem(this.storageKey) as Theme) || 'dark');

  setTheme(theme: Theme) {
    this.currentTheme.set(theme);
    localStorage.setItem(this.storageKey, theme);
    // Apply theme class to body
    document.body.className = `theme-${theme}`;
  }

  init() {
    document.body.className = `theme-${this.currentTheme()}`;
  }
}
