import { Injectable, signal } from "@angular/core";
import { Book } from "../models/book.model";

@Injectable({
    providedIn: 'root'
})
export class BookService{

    readonly books = signal<Book[]>([]);

    constructor() {
        this.getBooks();
    }

    getBooks(){
        this.books.set([
            {
                id: 1,
                title: 'The Great Gatsby',
                description: 'A classic American novel set in the Jazz Age that tells the story of the mysterious millionaire Jay Gatsby and his obsession with the beautiful Daisy Buchanan. Through the eyes of narrator Nick Carraway, we witness themes of decadence, idealism, resistance to change, and excess.',
                author: 'F. Scott Fitzgerald',
                isbn: '978-0743273565',
                gender: 'Classic Fiction',
                releaseDate: new Date('1925-04-10')
            },
            {
                id: 2,
                title: 'To Kill a Mockingbird',
                description: 'Set in the American South during the 1930s, this Pulitzer Prize-winning novel explores themes of racial injustice and moral growth through the eyes of young Scout Finch. Her father, Atticus Finch, defends a black man falsely accused of rape, teaching his children about courage and compassion.',
                author: 'Harper Lee',
                isbn: '978-0061120084',
                gender: 'Classic Fiction',
                releaseDate: new Date('1960-07-11')
            },
            {
                id: 3,
                title: '1984',
                description: 'A dystopian social science fiction novel that presents a chilling vision of a totalitarian future. Winston Smith struggles for freedom in a world of perpetual war, omnipresent government surveillance, and public manipulation. The novel explores themes of truth, freedom, and individuality.',
                author: 'George Orwell',
                isbn: '978-0451524935',
                gender: 'Science Fiction',
                releaseDate: new Date('1949-06-08')
            },
            {
                id: 4,
                title: 'The Hobbit',
                description: 'An enchanting fantasy adventure that follows Bilbo Baggins, a reluctant hobbit who is swept into an epic quest to reclaim the lost Dwarf Kingdom of Erebor from the fearsome dragon Smaug. Along the way, he discovers courage he never knew he had and finds a mysterious ring that will change Middle-earth forever.',
                author: 'J.R.R. Tolkien',
                isbn: '978-0547928227',
                gender: 'Fantasy',
                releaseDate: new Date('1937-09-21')
            },
            {
                id: 5,
                title: 'Pride and Prejudice',
                description: 'A romantic novel of manners that chronicles the relationship between Elizabeth Bennet, a spirited young woman, and Mr. Darcy, a wealthy gentleman. Set in Georgian England, the story explores themes of love, reputation, class, and the importance of marrying for love rather than money or social standing.',
                author: 'Jane Austen',
                isbn: '978-0141439518',
                gender: 'Romance',
                releaseDate: new Date('1813-01-28')
            }
        ]);
    }

    getBook(bookId: number){
        return this.books().find(book => book.id === bookId);
    }

    addBook(book: Book){
        this.books.update(prev => [...prev, book]);
    }

    updateBook(book: Book){
        let currentBook = this.getBook(book.id);
        
        if(!currentBook) return;

        currentBook.title ??= book.title;
        currentBook.author ??= book.author;
        currentBook.description ??= book.description;
        currentBook.gender ??= book.gender;
        currentBook.isbn ??= book.isbn;
        currentBook.releaseDate ??= book.releaseDate;

        this.books.update(prev => [...prev, currentBook]);
    }

    deleteBook(bookId: number){
        let currentBook = this.getBook(bookId);

        if(!currentBook) return;

        this.books.update(prev => [...prev.filter(x  => x.id !== bookId)]);
    }

}