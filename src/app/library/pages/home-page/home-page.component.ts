import { Component, computed, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TableComponent } from "../../components/table/table.component";
import { BookService } from '../../services/book.service';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [ReactiveFormsModule, TableComponent],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.css'
})
export class HomePageComponent {

  private readonly bookService = inject(BookService);
  books = computed(() => this.bookService.books());

  private readonly formBuilder = inject(FormBuilder);
  
  protected libraryForm = this.formBuilder.group({
    title: ['', [ Validators.required, Validators.minLength(5) ]],
    description: ['', [Validators.required, Validators.minLength(5)] ],
    author: ['', [ Validators.required, Validators.minLength(3) ]],
    isbn: ['', [ Validators.required, Validators.minLength(3) ]],
    gender: ['', [Validators.required, Validators.minLength(4)]],
    releaseDate: ['', [ Validators.required ]] //TODO: must be less than current date
  });

  saveBook(){
    this.libraryForm.markAllAsTouched();
    if(this.libraryForm.invalid) return;

    const { title, description,  author, isbn, releaseDate, gender } = this.libraryForm.controls;

    this.bookService.addBook({
      id: this.books().length + 1,
      title: title.value!,
      description: description.value!,
      author: author.value!,
      gender: gender.value!,
      isbn: isbn.value!,
      releaseDate: new Date(releaseDate.value!)

    });
  }

  get existBooks(){
    return this.books().length > 0;
  }
}
