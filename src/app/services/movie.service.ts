import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { MovieDetail, SearchResponse } from '../models/movie.model';

@Injectable({ providedIn: 'root' })
export class MovieService {
  private apiKey = '4439a54';
  private baseUrl = 'https://www.omdbapi.com/';
  private trendingIds = [
    'tt4154796','tt0816692','tt1375666','tt0468569',
    'tt0110912','tt6751668','tt0137523','tt7286456'
  ];

  constructor(private http: HttpClient) {}

  searchMovies(query: string, page = 1, type = ''): Observable<SearchResponse> {
    let url = `${this.baseUrl}?apikey=${this.apiKey}&s=${encodeURIComponent(query)}&page=${page}`;
    if (type) url += `&type=${type}`;
    return this.http.get<SearchResponse>(url).pipe(
      catchError(() => of({ Search: [], totalResults: '0', Response: 'False', Error: 'Network error' }))
    );
  }

  getMovieById(id: string): Observable<MovieDetail> {
    return this.http.get<MovieDetail>(`${this.baseUrl}?apikey=${this.apiKey}&i=${id}&plot=full`);
  }

  getTrendingIds(): string[] { return this.trendingIds; }

  getSuggestions(query: string): Observable<SearchResponse> {
    return this.http.get<SearchResponse>(`${this.baseUrl}?apikey=${this.apiKey}&s=${encodeURIComponent(query)}`).pipe(
      catchError(() => of({ Search: [], totalResults: '0', Response: 'False' }))
    );
  }
}
