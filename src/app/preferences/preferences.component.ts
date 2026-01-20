import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { ApiService } from '../services/api.service';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-preferences',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCheckboxModule,
    MatButtonModule,
    MatSnackBarModule
  ],
  templateUrl: './preferences.component.html',
  styleUrls: ['./preferences.component.css']
})
export class PreferencesComponent implements OnInit {
  categories: any[] = [];
  loading = false;

  constructor(private api: ApiService, private snack: MatSnackBar) {}

  ngOnInit() {
    this.loadAll();
  }

  loadAll() {
    this.loading = true;

    forkJoin({
      categories: this.api.getCategories(),
      preferences: this.api.getPreferences()
    }).subscribe({
      next: (res: any) => {
        const selectedIds = res.preferences.categories || [];

        this.categories = res.categories.map((c: any) => ({
          ...c,
          checked: selectedIds.includes(c.id)
        }));

        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  save() {
    const selected = this.categories
      .filter(c => c.checked)
      .map(c => c.id);

    this.api.savePreferences(selected).subscribe(() => {
      this.snack.open('Preferences saved!', 'Close', { duration: 2000 });
    });
  }
}
