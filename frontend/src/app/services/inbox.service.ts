import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface InboxDocument {
  id: number;
  booking: number | null;
  filename: string;
}

@Injectable({
  providedIn: 'root'
})
export class InboxService {
  private http: HttpClient;

  constructor(http: HttpClient) {
    this.http = http;
  }

  getDocuments(): Observable<InboxDocument[]> {
    return this.http.get<InboxDocument[]>('/api/inbox');
  }

  upload(files: File[]): Observable<{ success: boolean; count: number }> {
    const formData = new FormData();
    for (const file of files) {
      formData.append('documents[]', file, file.name);
    }
    return this.http.post<{ success: boolean; count: number }>('/api/inbox', formData);
  }

  assign(documentId: number, bookingId: number | null): Observable<unknown> {
    return this.http.put(`/api/documents/${documentId}`, { booking: bookingId });
  }

  delete(documentId: number): Observable<unknown> {
    return this.http.delete(`/api/documents/${documentId}`);
  }

  url(documentId: number): string {
    return `/api/documents/${documentId}`;
  }
}
