import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  loginForm: FormGroup;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.authService.login(this.loginForm.value).subscribe(
      (response) => {
        this.authService.saveSession(response);
        this.snackBar.open('Sikeres bejelentkezés.', 'OK', { duration: 2500 });
        this.router.navigate(['/products']);
      },
      (error) => {
        const message = error.error && error.error.message ? error.error.message : 'Sikertelen bejelentkezés.';
        this.snackBar.open(message, 'OK', { duration: 3000 });
        this.loading = false;
      },
      () => {
        this.loading = false;
      }
    );
  }
}
