import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NgIcon } from '@ng-icons/core';
import { FavoritesService } from '../../services/favorites.service';
import { TruncatePipe } from '../../pipes/truncate.pipe';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [CommonModule, RouterLink, TruncatePipe, NgIcon],
  templateUrl: './favorites.component.html',
  styleUrls: ['./favorites.component.css']
})
export class FavoritesComponent {
  favService = inject(FavoritesService);
  remove(id: string) { this.favService.remove(id); }
}
