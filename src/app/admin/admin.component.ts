import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { ChangeDetectorRef } from '@angular/core';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [
  CommonModule,
  FormsModule,
  MatInputModule,
  MatButtonModule,
  MatTableModule,
  MatCardModule,
  MatSnackBarModule,
  MatSelectModule,
  MatDatepickerModule,
  MatNativeDateModule,
  MatIconModule
],
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent implements OnInit {

  slots: any[] = [];
  categories: any[] = [];
  filterCategory: any = null;
filterStatus: string = 'all';

filteredSlots: any[] = [];


startDate: Date | null = null;
endDate: Date | null = null;


  showCategoryModal = false;
  showSlotModal = false;

  newCategory: any = { name: '' };

  newSlot: any = {
    start_time: '',
    end_time: '',
    category: null
  };

  displayedColumns = [
  'start_time',
  'end_time',
  'category',
  'booked_by',
  'email',
  'is_booked'
];


  // Loading states
  loading = false;
  savingCategory = false;
  savingSlot = false;
  

  constructor(
  private api: ApiService,
  private snack: MatSnackBar,
  private cdr: ChangeDetectorRef
) {}


  ngOnInit() {
    this.fetchAll();
  }

  fetchAll() {
    this.loading = true;
    this.loadCategories();
    this.loadSlots();
  }

loadCategories() {
  this.api.getCategories().subscribe((res: any) => {
    this.categories = [...res];  
    this.cdr.detectChanges();    
  });
}

loadSlots() {
  this.loading = true;

  this.api.getAdminSlots().subscribe((res: any) => {
    this.slots = [...res];          
    this.applyFilters();
    this.loading = false;

    this.cdr.detectChanges();      
  });
}


applyFilters() {
  const filtered = this.slots.filter(slot => {
    const categoryMatch = this.filterCategory
      ? Number(slot.category) === Number(this.filterCategory)
      : true;

    const statusMatch =
      this.filterStatus === 'all'
        ? true
        : this.filterStatus === 'booked'
        ? slot.is_booked
        : !slot.is_booked;

    return categoryMatch && statusMatch;
  });

  this.filteredSlots = [...filtered];  
  this.cdr.detectChanges();            
}


resetFilters() {
  this.filterCategory = null;
  this.filterStatus = 'all';
  this.applyFilters();
}


  // =========================
  // CATEGORY
  // =========================
  openCategoryModal() {
    this.showCategoryModal = true;
  }

  closeCategoryModal() {
  this.showCategoryModal = false;
  this.newCategory = { name: '' };
  this.cdr.detectChanges(); // ✅
}


createCategory() {
  if (!this.newCategory.name) {
    this.snack.open('Category name required', 'Close', { duration: 2000 });
    return;
  }

  this.savingCategory = true;

  this.api.createCategory(this.newCategory).subscribe({
    next: () => {
      this.snack.open('Category added', 'Close', { duration: 2000 });
      this.loadCategories();
      this.closeCategoryModal();
      this.savingCategory = false;

      this.cdr.detectChanges(); // ✅ FIX
    },
    error: () => {
      this.snack.open('Failed to create category', 'Close', { duration: 2000 });
      this.closeCategoryModal();
      this.savingCategory = false;

      this.cdr.detectChanges(); // ✅ FIX
    }
  });
}

  // =========================
  // SLOT
  // =========================
  openSlotModal() {
    this.showSlotModal = true;
  }

  closeSlotModal() {
    this.showSlotModal = false;
    this.newSlot = {
      start_time: '',
      end_time: '',
      category: null
    };
    this.cdr.detectChanges(); // ✅
  }

  createSlot() {
  if (!this.newSlot.start_time || !this.newSlot.end_time || !this.newSlot.category) {
    this.snack.open('All fields required', 'Close', { duration: 2000 });
    return;
  }

  this.savingSlot = true;

  this.api.addTimeslot(this.newSlot).subscribe({
    next: () => {
      this.snack.open('Slot created', 'Close', { duration: 2000 });
      this.loadSlots();

      this.savingSlot = false;
      this.closeSlotModal(); // closes safely
    },
    error: () => {
      this.snack.open('Failed to create slot', 'Close', { duration: 2000 });
      this.savingSlot = false;
    }
  });
}

}
