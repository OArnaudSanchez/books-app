import { DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { Book } from '../../models/book.model';

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './table.component.html',
  styleUrl: './table.component.css'
})
export class TableComponent {

  books = input<Book[]>([]);
}
