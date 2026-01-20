
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ApiService {
  unsubscribeSlot(slotId: number) {
      throw new Error('Method not implemented.');
  }
  baseUrl = 'http://localhost:8000/api';

  constructor(private http: HttpClient) {}

  login(data:any){ return this.http.post(this.baseUrl + '/token/', data); }
  register(data:any){ return this.http.post(this.baseUrl + '/users/register/', data); }

  getCategories(){ return this.http.get(this.baseUrl + '/core/categories/'); }
  getCalendar(startDate: string) {
  return this.http.get(this.baseUrl + '/core/calendar/?start=' + startDate);
}

  bookSlot(id:number){ return this.http.post(this.baseUrl + '/core/book/', { timeslot_id: id }); }
  unsubscribe(id:number){ return this.http.delete(this.baseUrl + '/core/unsubscribe/' + id + '/'); }

  addTimeslot(data:any){ return this.http.post(this.baseUrl + '/core/timeslots/create/', data); }
  getAdminSlots(){ return this.http.get(this.baseUrl + '/core/admin/timeslots/'); }
  savePreferences(categories: number[]) {
  return this.http.post(this.baseUrl + '/core/preferences/', { categories });
}
  createCategory(data: any) {
     return this.http.post(this.baseUrl + '/core/categories/', data);
    }
  getPreferences() {
  return this.http.get(this.baseUrl + '/core/preferences/');
}  

}
