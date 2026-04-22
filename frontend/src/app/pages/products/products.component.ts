import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { ProductService, Product } from '../../core/services/product.service';
import { ConfirmDialogComponent } from '../../shared/confirm-dialog/confirm-dialog.component';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {
  displayedColumns: string[] = ['name', 'partNumber', 'category', 'brand', 'vehicleCompatibility', 'price', 'quantity', 'status', 'actions'];
  products: Product[] = [];
  filteredProducts: Product[] = [];
  loading = true;
  filterText = '';
  selectedCategory = 'Összes kategória';
  selectedStatus = 'Összes állapot';
  categories: string[] = [];

  constructor(
    private productService: ProductService,
    private authService: AuthService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  get isAdmin(): boolean {
    return this.authService.isAdmin();
  }

  get isStandardUser(): boolean {
    return this.authService.isStandardUser();
  }

  loadProducts(): void {
    this.loading = true;
    this.productService.getProducts().subscribe(
      (products) => {
        this.products = products;
        this.categories = Array.from(new Set(products.map((product) => product.category))).sort();
        this.applyFilter();
      },
      () => {
        this.snackBar.open('Nem sikerült betölteni az alkatrészeket.', 'OK', { duration: 3000 });
      },
      () => {
        this.loading = false;
      }
    );
  }

  applyFilter(): void {
    const value = this.filterText.trim().toLowerCase();

    this.filteredProducts = this.products.filter((product) => {
      const matchesText = !value ||
        product.name.toLowerCase().includes(value) ||
        product.partNumber.toLowerCase().includes(value) ||
        product.brand.toLowerCase().includes(value);

      const matchesCategory = this.selectedCategory === 'Összes kategória' || product.category === this.selectedCategory;
      const matchesStatus = this.selectedStatus === 'Összes állapot' || this.getStatus(product) === this.selectedStatus;

      return matchesText && matchesCategory && matchesStatus;
    });
  }

  getStatus(product: Product): string {
    if (product.quantity === 0) {
      return 'Nincs készleten';
    }

    if (product.quantity <= product.minStock) {
      return 'Alacsony készlet';
    }

    return 'Raktáron';
  }

  get totalProducts(): number {
    return this.products.length;
  }

  get lowStockCount(): number {
    return this.products.filter((product) => product.quantity <= product.minStock).length;
  }

  get categoryCount(): number {
    return this.categories.length;
  }

  get totalInventoryValue(): number {
    return this.products.reduce((sum, product) => sum + (product.price * product.quantity), 0);
  }

  deleteProduct(product: Product): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '380px',
      data: {
        title: 'Alkatrész törlése',
        message: `Biztosan törölni szeretnéd a(z) ${product.name} tételt? Ez a művelet nem vonható vissza.`
      }
    });

    dialogRef.afterClosed().subscribe((confirmed) => {
      if (!confirmed || !product._id) {
        return;
      }

      this.productService.deleteProduct(product._id).subscribe(
        () => {
          this.snackBar.open('Az alkatrész törölve lett.', 'OK', { duration: 2500 });
          this.loadProducts();
        },
        () => {
          this.snackBar.open('A törlés nem sikerült.', 'OK', { duration: 3000 });
        }
      );
    });
  }

  buyProduct(product: Product): void {
    if (!product._id) {
      return;
    }

    this.productService.purchaseProduct(product._id, 1).subscribe(
      () => {
        this.snackBar.open(`A vásárlás sikeres volt: ${product.name}`, 'OK', { duration: 2500 });
        this.loadProducts();
      },
      (error) => {
        const message = error.error && error.error.message ? error.error.message : 'A vásárlás nem sikerült.';
        this.snackBar.open(message, 'OK', { duration: 3000 });
      }
    );
  }
}
