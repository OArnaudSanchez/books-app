import { Component, input } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { FormUtils } from '../../utils/form.utils';

@Component({
  selector: 'app-form-field',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './form-field.component.html',
  styleUrl: './form-field.component.css'
})
export class FormFieldComponent {

  id = input.required<string>();
  label = input.required<string>();
  formGroup = input.required<FormGroup>();
  type = input<string>('text');

  protected formUtils = FormUtils;

}
