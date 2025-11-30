export interface Book{
    id: number;
    title: string;
    description: string;
    author: string;
    isbn: string;
    genre: AllowedGenres; 
    releaseDate: Date;
}

export type AllowedGenres = 
'Classic Fiction' | 'Science Fiction' | 'Fantasy' |
'Romance' | 'Mystery' | 'Thriller' | 'Horror' |
'Biography' | 'History' | 'Self-Help';