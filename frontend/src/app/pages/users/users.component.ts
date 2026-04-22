import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../../core/services/auth.service';
import { UserService, AppUser } from '../../core/services/user.service';
import { ConfirmDialogComponent } from '../../shared/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css']
})
export class UsersComponent implements OnInit {
  displayedColumns: string[] = ['username', 'role', 'createdAt', 'actions'];
  users: AppUser[] = [];
  loading = true;

  constructor(
    private userService: UserService,
    private authService: AuthService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading = true;
    this.userService.getUsers().subscribe(
      (users) => {
        this.users = users;
      },
      () => {
        this.snackBar.open('A felhasználók betöltése nem sikerült.', 'OK', { duration: 3000 });
      },
      () => this.loading = false
    );
  }

  isCurrentUser(user: AppUser): boolean {
    const currentUser = this.authService.getCurrentUser();
    return currentUser ? currentUser.id === user._id : false;
  }

  deleteUser(user: AppUser): void {
    if (this.isCurrentUser(user) || user.role === 'admin') {
      return;
    }

    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '380px',
      data: {
        title: 'Felhasználó törlése',
        message: `Biztosan törölni szeretnéd a(z) ${user.username} felhasználót? Ez a művelet nem vonható vissza.`
      }
    });

    dialogRef.afterClosed().subscribe((confirmed) => {
      if (!confirmed) {
        return;
      }

      this.userService.deleteUser(user._id).subscribe(
        () => {
          this.snackBar.open('A felhasználó törölve lett.', 'OK', { duration: 2500 });
          this.loadUsers();
        },
        (error) => {
          const message = error.error && error.error.message ? error.error.message : 'A felhasználó törlése nem sikerült.';
          this.snackBar.open(message, 'OK', { duration: 3000 });
        }
      );
    });
  }
}
