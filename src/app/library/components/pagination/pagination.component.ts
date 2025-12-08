import { Component, inject } from '@angular/core';
import { BookService } from '../../services/book.service';

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [],
  templateUrl: './pagination.component.html',
  styleUrl: './pagination.component.css'
})
export class PaginationComponent {

  private readonly bookService = inject(BookService);
  pageNumbers = this.bookService.pageNumbers();
  currentPage = this.bookService.currentPage;

  prevPage(){
    const p = this.bookService.currentPage();
    if (p > 1) this.bookService.currentPage.set(p - 1);
  }

  nextPage(){
    const page = this.bookService.currentPage();
    if (page < this.bookService.totalPages()) this.bookService.currentPage.set(page + 1);
  }

  setPage(page: number){
    this.bookService.setPage(page);
  }

  get isFirstPage(){
    const firstPage = 1;
    return this.bookService.currentPage() === firstPage;
  }

  get isLastPage(){
    const firstPage = 1;
    return this.bookService.currentPage() === this.bookService.totalPages();
  }
}
