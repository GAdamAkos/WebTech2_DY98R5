import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ProductService } from '../../core/services/product.service';

@Component({
  selector: 'app-add-product',
  templateUrl: './add-product.component.html',
  styleUrls: ['./add-product.component.css']
})
export class AddProductComponent {
  productForm: FormGroup;
  loading = false;
  categories: string[] = [
    'Motoralkatrészek',
    'Fékalkatrészek',
    'Futómű',
    'Szűrők',
    'Elektromos alkatrészek',
    'Hűtés',
    'Világítás',
    'Karosszéria',
    'Folyadékok'
  ];

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.productForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      partNumber: ['', [Validators.required, Validators.minLength(3)]],
      category: ['', [Validators.required]],
      brand: ['', [Validators.required, Validators.minLength(2)]],
      vehicleCompatibility: ['', [Validators.required, Validators.minLength(2)]],
      price: ['', [Validators.required, Validators.pattern('^[0-9]+$'), Validators.min(1)]],
      quantity: ['', [Validators.required, Validators.pattern('^[0-9]+$'), Validators.min(0)]],
      minStock: ['', [Validators.required, Validators.pattern('^[0-9]+$'), Validators.min(0)]],
      location: ['', [Validators.required, Validators.minLength(2)]],
      supplier: ['', [Validators.required, Validators.minLength(2)]]
    });
  }

  onSubmit(): void {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    const payload = {
      ...this.productForm.value,
      partNumber: String(this.productForm.value.partNumber).trim().toUpperCase(),
      price: Number(this.productForm.value.price),
      quantity: Number(this.productForm.value.quantity),
      minStock: Number(this.productForm.value.minStock)
    };

    this.productService.addProduct(payload).subscribe(
      () => {
        this.snackBar.open('Az alkatrész sikeresen rögzítve lett.', 'OK', { duration: 2500 });
        this.router.navigate(['/products']);
      },
      (error) => {
        const message = error.error && error.error.message ? error.error.message : 'A mentés nem sikerült.';
        this.snackBar.open(message, 'OK', { duration: 3500 });
        this.loading = false;
      },
      () => {
        this.loading = false;
      }
    );
  }
}
