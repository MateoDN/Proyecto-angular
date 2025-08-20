import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  title = 'Registro';
  submitted = false;

  // ✅ inyecta primero...
  private fb = inject(FormBuilder);

  // ✅ ...y ahora sí usa fb para crear el formulario
  form = this.fb.group({
    nombre: ['', [Validators.required, Validators.minLength(2)]],
    apellido: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  get f() {
    return this.form.controls;
  }

  showError(controlName: string, error: string): boolean {
    const control = this.form.get(controlName);
    return !!(control && control.touched && control.hasError(error));
  }

  onSubmit() {
    this.submitted = true; // ✅ era "true", no "truWSe"

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    alert('Registro exitoso:\n' + JSON.stringify(this.form.value, null, 2));
    this.form.reset();
    this.submitted = false;
  }
}
