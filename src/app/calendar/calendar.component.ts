import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-calendar',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatSelectModule,
    MatProgressSpinnerModule,
    MatFormFieldModule
  ],
  templateUrl: './calendar.component.html',
  styleUrls: ['./calendar.component.css']
})
export class CalendarComponent implements OnInit {
  slots: any[] = [];
  filteredSlots: any[] = [];
  categories: any[] = [];

  selectedCategory: number = 0;

  currentStartDate!: Date;
  loading = false;
  actionSlotId: number | null = null;

  constructor(
    private api: ApiService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.currentStartDate = this.getWeekStart(new Date());
    this.loadCategories();
    this.loadSlots();
  }

  getWeekStart(date: Date): Date {
    const d = new Date(date);
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1);
    return new Date(d.setDate(diff));
  }

  formatDate(date: Date): string {
    const y = date.getFullYear();
    const m = ('0' + (date.getMonth() + 1)).slice(-2);
    const d = ('0' + date.getDate()).slice(-2);
    return `${y}-${m}-${d}`;
  }

  loadCategories() {
    this.api.getCategories().subscribe((res: any) => {
      this.categories = [...res];
      this.cdr.detectChanges();
    });
  }

  loadSlots() {
    this.loading = true;
    this.filteredSlots = [];

    const start = this.formatDate(this.currentStartDate);

    this.api.getCalendar(start).subscribe({
      next: (res: any) => {
        this.slots = [...res];
        this.applyFilter();
        this.loading = false;
        this.cdr.detectChanges(); // 🔥 force UI update
      },
      error: () => {
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  onCategoryChange(value: any) {
    this.selectedCategory = Number(value);
    this.applyFilter();
    this.cdr.detectChanges();
  }

  applyFilter() {
    if (this.selectedCategory === 0) {
      this.filteredSlots = [...this.slots];
    } else {
      const id = Number(this.selectedCategory);
      this.filteredSlots = this.slots.filter(
        s => Number(s.category_id) === id
      );
    }
  }

  prevWeek() {
    const d = new Date(this.currentStartDate);
    d.setDate(d.getDate() - 7);
    this.currentStartDate = this.getWeekStart(d);
    this.loadSlots();
  }

  nextWeek() {
    const d = new Date(this.currentStartDate);
    d.setDate(d.getDate() + 7);
    this.currentStartDate = this.getWeekStart(d);
    this.loadSlots();
  }

  book(slotId: number) {
    this.actionSlotId = slotId;

    this.api.bookSlot(slotId).subscribe({
      next: () => {
        this.actionSlotId = null;
        this.loadSlots();
      },
      error: () => {
        this.actionSlotId = null;
      }
    });
  }

  unsubscribe(slotId: number) {
    this.actionSlotId = slotId;

    this.api.unsubscribe(slotId).subscribe({
      next: () => {
        this.actionSlotId = null;
        this.loadSlots();
      },
      error: () => {
        this.actionSlotId = null;
      }
    });
  }
}
