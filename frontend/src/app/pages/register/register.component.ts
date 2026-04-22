import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  registerForm: FormGroup;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.registerForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]]
    }, { validators: this.passwordMatchValidator });
  }

  passwordMatchValidator(group: AbstractControl): { [key: string]: boolean } | null {
    const passwordControl = group.get('password');
    const confirmPasswordControl = group.get('confirmPassword');
    const password = passwordControl ? passwordControl.value : null;
    const confirmPassword = confirmPasswordControl ? confirmPasswordControl.value : null;
    return password && confirmPassword && password !== confirmPassword ? { passwordMismatch: true } : null;
  }

  onSubmit(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.authService.register({
      username: this.registerForm.value.username,
      password: this.registerForm.value.password
    }).subscribe(
      (response) => {
        this.authService.saveSession(response);
        this.snackBar.open('Sikeres regisztráció. Üdv az AutoStock Pro rendszerben!', 'OK', { duration: 3000 });
        this.router.navigate(['/products']);
      },
      (error) => {
        const message = error.error && error.error.message ? error.error.message : 'A regisztráció nem sikerült.';
        this.snackBar.open(message, 'OK', { duration: 3500 });
        this.loading = false;
      },
      () => {
        this.loading = false;
      }
    );
  }
}
