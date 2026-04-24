// Movie search result (from list/search)
export interface MovieSummary {
  imdbID: string;
  Title: string;
  Year: string;
  Type: string;
  Poster: string;
}

// Full movie detail (from detail endpoint)
export interface MovieDetail {
  imdbID: string;
  Title: string;
  Year: string;
  Rated: string;
  Released: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Writer: string;
  Actors: string;
  Plot: string;
  Language: string;
  Country: string;
  Awards: string;
  Poster: string;
  Ratings: Rating[];
  imdbRating: string;
  imdbVotes: string;
  Type: string;
  BoxOffice: string;
  Response: string;
}

export interface Rating {
  Source: string;
  Value: string;
}

export interface SearchResponse {
  Search: MovieSummary[];
  totalResults: string;
  Response: string;
  Error?: string;
}

// Theme type
export type Theme = 'dark' | 'light' | 'neon' | 'minimal';
