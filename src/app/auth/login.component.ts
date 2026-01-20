import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { ApiService } from '../services/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, MatInputModule, MatCardModule, MatButtonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  form: any = {};

  constructor(private api: ApiService, private router: Router) {}

  submit() {
    this.api.login(this.form).subscribe((res: any) => {
      localStorage.setItem('token', res.access);
      localStorage.setItem('is_admin', res.is_admin); // 🔥 IMPORTANT

  if (res.is_admin) {
    this.router.navigate(['/admin'], { replaceUrl: true });
  } else {
      // ✅ Redirect to main calendar page
      this.router.navigate(['/'], { replaceUrl: true });
  }
    });
  }
}
