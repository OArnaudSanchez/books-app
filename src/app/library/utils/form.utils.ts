import { AbstractControl, FormGroup, ValidationErrors } from "@angular/forms";
import { BookService } from "../services/book.service";

export class FormUtils {

  static isInvalidField(fieldName: string, myForm: FormGroup): boolean | null {
    return (
      myForm.controls[fieldName].errors &&
      myForm.controls[fieldName].touched
    );
  }

  static getFieldError(fieldName: string, myForm: FormGroup): string | null {
    if (!myForm.controls[fieldName]) return null;
    const errors = myForm.controls[fieldName].errors ?? {};
    return this.getFieldTextErrors(errors);
  }

  static isFormValid(myForm: FormGroup){
    return myForm.valid;
  }

  private static getFieldTextErrors(errors: ValidationErrors): string | null{
     for (const key of Object.keys(errors)) {
      if (key === 'required') return 'Este campo es requerido';
      if (key === 'minlength') return `Debe tener minimo ${errors['minlength'].requiredLength} letras`;
      if (key === 'hasExceedCurrentDate') return `No puede ser mayor a la fecha actual`;
      if (key === 'duplicatedIsbn') return 'Ya existe un libro con este ISBN';
    }
    return null;
  }

  static checkReleaseDate(control: AbstractControl): ValidationErrors | null{
    const parsedDate = new Date(control.value);
    const currentDate = new Date();
    return parsedDate > currentDate ? { hasExceedCurrentDate: true } : null;
  }

  static checkUniqueIsbn(bookService: BookService) {
    return (control: AbstractControl): ValidationErrors | null => {
      const isbn = control.value?.trim();
      if (!isbn) return null;

      const exists = bookService.books().some(b => b.isbn === isbn);

      return exists ? { duplicatedIsbn: true } : null;
    }
  }
}
