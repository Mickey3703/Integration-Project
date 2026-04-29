import { Component, ChangeDetectionStrategy } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api';

@Component({
  selector: 'app-form-page',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './form-page.html',
  styleUrl: './form-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormPageComponent {
  submitted = false;
  successMessage = '';
  errorMessage = '';
  loading = false;

  form;

  constructor(
    private fb: FormBuilder,
    private api: ApiService
  ) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
    });
  }

  submit() {
    this.submitted = true;
    this.successMessage = '';
    this.errorMessage = '';
    this.loading = true;

    if (this.form.invalid) {
      this.loading = false;
      return;
    }

    const payload = {
      name: this.form.value.name ?? '',
      email: this.form.value.email ?? '',
    };

    this.api.submitForm(payload).subscribe({
      next: (res) => {
        this.successMessage = res.message;
        this.form.reset({
          name: '',
          email: '',
        });
        this.submitted = false;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Request failed. Try again.';
        this.loading = false;
      },
    });
  }
}
