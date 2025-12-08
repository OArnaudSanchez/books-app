import { Component, computed, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormFieldComponent } from "../../components/form-field/form-field.component";
import { TableComponent } from "../../components/table/table.component";
import { AllowedGenres } from '../../models/book.model';
import { BookService } from '../../services/book.service';
import { FormUtils } from '../../utils/form.utils';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [ReactiveFormsModule, TableComponent, FormFieldComponent],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.css'
})
export class HomePageComponent {

  private readonly bookService = inject(BookService);
  private readonly formBuilder = inject(FormBuilder);

  books = computed(() => this.bookService.paginatedBooks());
  allowedGenres = this.bookService.allowedGenres;

  protected formUtils = FormUtils;
  
  protected libraryForm = this.formBuilder.nonNullable.group({
    title: ['', [ Validators.required, Validators.minLength(3) ]],
    description: ['', [Validators.required, Validators.minLength(10)] ],
    author: ['', [ Validators.required, Validators.minLength(3) ]],
    isbn: ['', [ Validators.required, Validators.minLength(3), FormUtils.checkUniqueIsbn(this.bookService) ]],
    genre: ['', [Validators.required, Validators.minLength(4)]],
    releaseDate: ['', [ Validators.required, FormUtils.checkReleaseDate ]]
  });

  saveBook(){
    this.libraryForm.markAllAsTouched();
    if(this.libraryForm.invalid) return;

    const formValue = this.libraryForm.getRawValue();

    this.bookService.addBook({
      ...formValue,
      genre: formValue.genre as AllowedGenres,
      releaseDate: new Date(formValue.releaseDate)
    });

    this.libraryForm.reset();
  }

  deleteBook(bookId: number){
    this.bookService.deleteBook(bookId);
  }

  get existBooks(){
    return this.books().length > 0;
  }
}
