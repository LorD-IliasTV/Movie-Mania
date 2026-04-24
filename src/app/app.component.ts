import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { ThemeService } from './services/theme.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent],
  template: `
    <app-navbar></app-navbar>
    <main class="main-content">
      <router-outlet></router-outlet>
    </main>
  `,
  styles: [`
  .main-content { min-height: calc(100vh - 64px); }
  :host { display: block; overflow-x: hidden; }
`]
})
export class AppComponent implements OnInit {
  private themeService = inject(ThemeService);
  ngOnInit() { this.themeService.init(); }
}
