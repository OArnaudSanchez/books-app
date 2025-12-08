import { DatePipe, TitleCasePipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { Book } from '../../models/book.model';
import { PaginationComponent } from "../pagination/pagination.component";

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [DatePipe, TitleCasePipe, PaginationComponent],
  templateUrl: './table.component.html',
  styleUrl: './table.component.css'
})
export class TableComponent {

  books = input<Book[]>([]);
  deleteBookEvent = output<number>();

  updateBook(book: Book){
    console.log('Update: ', JSON.stringify(book));
  }

  deleteBook(bookId: number){
    if(!confirm('Desea eliminar este libro?')) return;
    
    this.deleteBookEvent.emit(bookId);
  }
}

// TODO: Git commit -m "feat: add pagination support"