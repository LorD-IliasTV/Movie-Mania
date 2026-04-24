import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'starRating', standalone: true })
export class StarRatingPipe implements PipeTransform {
  // Converts "7.5/10" or "75%" to star string like "★★★★☆"
  transform(value: string): string {
    if (!value || value === 'N/A') return '☆☆☆☆☆';
    let num = 0;
    if (value.includes('/10')) num = parseFloat(value) / 2;
    else if (value.includes('/100')) num = parseFloat(value) / 20;
    else if (value.includes('%')) num = parseFloat(value) / 20;
    else num = parseFloat(value) / 2;
    const stars = Math.round(num);
    return '★'.repeat(Math.min(stars, 5)) + '☆'.repeat(Math.max(0, 5 - stars));
  }
}
