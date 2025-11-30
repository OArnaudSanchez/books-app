
export interface Book{
    id: number;
    title: string;
    description: string;
    author: string;
    isbn: string;
    gender: string; //TODO: Create an interface to manage all the genders
    releaseDate: Date;
}