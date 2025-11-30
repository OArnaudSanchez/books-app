import { DatePipe, TitleCasePipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { Book } from '../../models/book.model';

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [DatePipe, TitleCasePipe],
  templateUrl: './table.component.html',
  styleUrl: './table.component.css'
})
export class TableComponent {

  books = input<Book[]>([]);
  deleteBookEvent = output<number>();

  deleteBook(bookId: number){
    if(!confirm('Desea eliminar este libro?')) return;
    
    this.deleteBookEvent.emit(bookId);
  }
}
