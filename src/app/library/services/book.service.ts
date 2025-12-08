import { computed, inject, Injectable, signal } from "@angular/core";
import { AllowedGenres, Book } from "../models/book.model";
import { LocalStorageService } from "./local-storage.service";

@Injectable({
    providedIn: 'root'
})
export class BookService{

    private readonly localStorageService = inject(LocalStorageService);
    readonly books = signal<Book[]>([]);
    readonly allowedGenres: AllowedGenres[] = ['Biography', 'Classic Fiction', 'Fantasy', 'History', 'Horror', 'Mystery', 'Science Fiction', 'Self-Help', 'Thriller'];

    readonly pageSize = signal(5);
    readonly currentPage = signal(1);

    readonly paginatedBooks = computed(() => {
        const startIndex = (this.currentPage() - 1) * this.pageSize();
        return this.books().slice(startIndex, startIndex + this.pageSize());
    });
    
    readonly totalPages = computed(() => Math.ceil(this.books().length / this.pageSize()));

    readonly pageNumbers = computed(() => 
        Array.from({ length: this.totalPages() }, (_, i) => i + 1)
    );

    setPage(page: number){
        this.currentPage.set(page);
    }

    constructor() {
        this.books.set(this.localStorageService.loadBooks());
    }

    private persist(){
        this.localStorageService.saveBooks(this.books());
    }

    getBook(bookId: number){
        return this.books().find(book => book.id === bookId);
    }

    addBook(book: Omit<Book, 'id'>){
        const nextBookId = this.generateNextId();
        this.books.update(prev => [...prev, {id: nextBookId, ...book,}]);
        this.persist();
    }

    updateBook(updatedBook: Book){
        this.books.update(prev => prev.map(book => book.id === updatedBook.id ? { ...book, ...updatedBook } : book));
        this.persist();
    }

    deleteBook(bookId: number){
        this.books.update(prev => prev.filter(book => book.id !== bookId));
        this.persist();
    }

    private generateNextId(): number {
        const books = this.books();
        return books.length === 0 ? 1 : Math.max(...books.map(b => b.id)) + 1;
    }

}