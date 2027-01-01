import { Injectable, signal, effect } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class FilterService {
  filterYear = signal<number>(new Date().getFullYear());
  filterMonth = signal<number>(0);

  // List search, kept here so it survives editing a booking
  search = signal('');
  flags = signal<string[]>([]);

  private initialized = false;

  constructor(private http: HttpClient) {}

  load(): void {
    if (this.initialized) return;
    this.initialized = true;

    this.http.get<any>('/api/filter').subscribe({
      next: (filter) => {
        // the session may deliver strings, the selects compare numbers
        this.filterYear.set(Number(filter.year));
        this.filterMonth.set(Number(filter.month));
      }
    });
  }

  setFilter(year: number, month: number): void {
    this.filterYear.set(year);
    this.filterMonth.set(month);
    this.http.post('/api/filter', { year, month }).subscribe();
  }

  yearRange(): number[] {
    const current = new Date().getFullYear();
    return Array.from({ length: 13 }, (_, i) => current - 10 + i);
  }

  monthLabels = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli',
                 'August', 'September', 'Oktober', 'November', 'Dezember'];
}
