import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { BookingService } from '../../services/booking.service';
import { InboxDocument, InboxService } from '../../services/inbox.service';

interface BookingOption {
  id: number;
  label: string;
  date: number | string;
  amount: number;
  type: number;
}

@Component({
  selector: 'app-inbox',
  templateUrl: './inbox.component.html',
  styleUrl: './inbox.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    DatePipe,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatSelectModule,
    MatSnackBarModule
  ]
})
export class InboxComponent implements OnInit {
  private readonly inboxService = inject(InboxService);
  private readonly bookingService = inject(BookingService);
  private readonly snackBar = inject(MatSnackBar);

  protected readonly documents = signal<InboxDocument[]>([]);
  protected readonly bookings = signal<BookingOption[]>([]);
  protected readonly uploading = signal(false);
  // iOS Safari does not support the Web Share Target API
  protected readonly showShareHint = !/iPad|iPhone|iPod/.test(navigator.userAgent);

  ngOnInit(): void {
    this.reload();
    this.bookingService.getAllBookings().subscribe(list => {
      this.bookings.set([...list].reverse());
    });
  }

  protected url(id: number): string {
    return this.inboxService.url(id);
  }

  protected bookingDate(booking: BookingOption): Date | string {
    return typeof booking.date === 'number' || /^\d+$/.test(String(booking.date))
      ? new Date(Number(booking.date) * 1000)
      : String(booking.date);
  }

  protected formatAmount(booking: BookingOption): string {
    const value = (booking.type === 1 ? -1 : 1) * booking.amount / 100;
    return value.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  protected onFiles(event: Event): void {
    const input = event.target as HTMLInputElement;
    const files = Array.from(input.files ?? []);
    if (files.length === 0) {
      return;
    }
    this.uploading.set(true);
    this.inboxService.upload(files).subscribe({
      next: () => {
        this.uploading.set(false);
        input.value = '';
        this.snackBar.open('Dateien hochgeladen', 'OK', { duration: 3000 });
        this.reload();
      },
      error: () => {
        this.uploading.set(false);
        this.snackBar.open('Fehler beim Hochladen', 'OK', { duration: 4000 });
      }
    });
  }

  protected assign(doc: InboxDocument, bookingId: number): void {
    this.inboxService.assign(doc.id, bookingId).subscribe({
      next: () => {
        this.documents.update(list => list.filter(d => d.id !== doc.id));
        this.snackBar.open('Dokument zugeordnet', 'OK', { duration: 3000 });
      },
      error: () => this.snackBar.open('Zuordnung fehlgeschlagen', 'OK', { duration: 4000 })
    });
  }

  protected remove(doc: InboxDocument): void {
    if (!confirm(`"${doc.filename}" wirklich löschen?`)) {
      return;
    }
    this.inboxService.delete(doc.id).subscribe({
      next: () => this.documents.update(list => list.filter(d => d.id !== doc.id)),
      error: () => this.snackBar.open('Löschen fehlgeschlagen', 'OK', { duration: 4000 })
    });
  }

  private reload(): void {
    this.inboxService.getDocuments().subscribe(list => this.documents.set(list));
  }
}
