import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgIcon } from '@ng-icons/core';
import { ThemeService } from '../../services/theme.service';
import { Theme } from '../../models/movie.model';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule, FormsModule, NgIcon],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  themeService = inject(ThemeService);
  themes: { value: Theme; label: string; icon: string }[] = [
    { value: 'dark',    label: 'Dark',    icon: '🌑' },
    { value: 'light',   label: 'Light',   icon: '☀️' },
    { value: 'neon',    label: 'Neon',    icon: '⚡' },
    { value: 'minimal', label: 'Minimal', icon: '🪷' }
  ];
  menuOpen = false;
  setTheme(theme: Theme) { this.themeService.setTheme(theme); }
  toggleMenu() { this.menuOpen = !this.menuOpen; }
}
