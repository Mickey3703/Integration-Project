import { describe, it, expect, beforeEach, vi } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormPageComponent } from './form-page';
import { ApiService } from '../../services/api';
import { of, throwError } from 'rxjs';

describe('FormPageComponent', () => {
  let component: FormPageComponent;
  let fixture: ComponentFixture<FormPageComponent>;
  let apiServiceMock: any;

  beforeEach(async () => {
    apiServiceMock = {
      submitForm: vi.fn(),
    };

    await TestBed.configureTestingModule({
      imports: [FormPageComponent],
      providers: [{ provide: ApiService, useValue: apiServiceMock }],
    }).compileComponents();

    fixture = TestBed.createComponent(FormPageComponent);
    component = fixture.componentInstance;

    fixture.detectChanges();
  });

  // No errors before submit
  it('should NOT show validation errors before submit', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const errors = compiled.querySelectorAll('.error');

    expect(errors.length).toBe(0);
  });

  // Validation errors after invalid submit
  it('should show validation errors after submit when form is invalid', async () => {
    component.form.setValue({
      name: '',
      email: '',
    });

    component.submit();

    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const errors = compiled.querySelectorAll('.error');

    expect(errors.length).toBeGreaterThan(0);
  });

  //API is called when form is valid
  it('should call ApiService when form is valid', () => {
    apiServiceMock.submitForm.mockReturnValue(
      of({ message: 'Success' })
    );

    component.form.setValue({
      name: 'John',
      email: 'john@example.com',
    });

    component.submit();

    expect(apiServiceMock.submitForm).toHaveBeenCalled();
  });

  //Success message on success response
  it('should show success message after API success', async () => {
    apiServiceMock.submitForm.mockReturnValue(
      of({ message: 'Success!' })
    );

    component.form.setValue({
      name: 'John',
      email: 'john@example.com',
    });

    component.submit();

    fixture.detectChanges();
    await fixture.whenStable();

    expect(component.successMessage).toBe('Success!');
  });

  //Error message on failure
  it('should show error message when API fails', async () => {
    apiServiceMock.submitForm.mockReturnValue(
      throwError(() => new Error('API Error'))
    );

    component.form.setValue({
      name: 'John',
      email: 'john@example.com',
    });

    component.submit();

    fixture.detectChanges();
    await fixture.whenStable();

    expect(component.errorMessage).toBeTruthy();
  });
});
