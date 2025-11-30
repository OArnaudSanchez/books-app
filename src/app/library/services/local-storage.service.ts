import { Injectable } from "@angular/core";
import { Book } from "../models/book.model";

const LOCAL_STORAGE_KEY = 'books';

@Injectable({
    providedIn: 'root'
})
export class LocalStorageService{

    loadBooks(): Book[]{
        try{
            return JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) ?? '[]');
        }
        catch{
            return [];
        }
    }

    saveBooks(books: Book[]){
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(books));
    }
}