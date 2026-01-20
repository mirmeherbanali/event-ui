import { Component } from '@angular/core';
import { Router, RouterOutlet,RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatToolbarModule } from '@angular/material/toolbar';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,      // ✅ KEEP THIS
    RouterModule, 
    MatSidenavModule,
    MatListModule,
    MatToolbarModule
  ],
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.css']
})
export class LayoutComponent {
  isAdmin = false;

  constructor(private router: Router) {}
  
ngOnInit() {
    const isAdmin = localStorage.getItem('is_admin') === 'true';
    const token = localStorage.getItem('access');

    this.isAdmin = isAdmin;

    // 🔥 AUTO REDIRECT LOGIC
    if (token) {
      const currentUrl = this.router.url;

      if (isAdmin && currentUrl === '/') {
        this.router.navigate(['/admin'], { replaceUrl: true });
      }

      if (!isAdmin && currentUrl === '/admin') {
        this.router.navigate(['/'], { replaceUrl: true });
      }
    }
  }
  logout() {
    localStorage.clear();
    this.router.navigate(['/login'], { replaceUrl: true });
  }
}
