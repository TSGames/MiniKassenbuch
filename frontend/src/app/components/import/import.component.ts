import { Component, OnInit, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { ImportService } from '../../services/import.service';
import { AccountService } from '../../services/account.service';
import { CurrencyService } from '../../services/currency.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from '../header/header.component';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatStepperModule } from '@angular/material/stepper';
import { MatProgressBarModule } from '@angular/material/progress-bar';

interface ImportConfig {
  separator: string;
  mappings: { [key: string]: string };
  autoDetectCategory?: boolean;
}

interface ImportResponse {
  bookings: any[];
  headers?: string[];
}

enum ImportStep {
  FileSelect,
  Config,
  Preview,
  Confirm,
  Complete
}

@Component({
  selector: 'app-import',
  templateUrl: './import.component.html',
  styleUrls: ['./import.component.scss'],
  imports: [
    FormsModule,
    CommonModule,
    HeaderComponent,
    MatCardModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatTableModule,
    MatIconModule,
    MatStepperModule,
    MatProgressBarModule
  ],
  standalone: true
})
export class ImportComponent implements OnInit {
  // State management
  currentStep = signal<ImportStep>(ImportStep.FileSelect);
  csvSeparator = signal(';');
  csvContent = signal<string | null>(null);
  autoDetectCategory = signal(true);
  previewData = signal<any[]>([]);
  headers = signal<string[]>([]);
  mappings = signal<{ [key: string]: string }>({});
  isLoading = signal(false);
  error = signal<string | null>(null);

  readonly = signal(false);

  readonly mappingFields = [
    { key: 'date', label: 'Datum', pattern: /^buchung$|buchungs(tag|datum)|datum|valuta|wertstellung/i },
    { key: 'label', label: 'Bezeichnung', pattern: /auftraggeber|empfänger|zahlungs|begünstigt|beguenstigt|name/i },
    { key: 'amount', label: 'Betrag', pattern: /^(betrag|umsatz)/i },
    { key: 'notes', label: 'Bemerkung', pattern: /verwendungszweck/i }
  ];

  // Computed properties
  ImportStep = ImportStep;
  displayedColumns = computed(() => {
    const cols = this.headers().length > 0 ? this.headers() : [];
    return ['status', ...cols];
  });

  isMapped = computed(() => !!this.mappings()['date'] && !!this.mappings()['amount']);

  hasInvalidRows = computed(() =>
    this.previewData().some((row: any) => row._invalid || row._duplicate)
  );

  validRowCount = computed(() =>
    this.previewData().filter((row: any) => !row._invalid && !row._duplicate).length
  );

  constructor(
    private router: Router,
    private importService: ImportService,
    private accountService: AccountService,
    public currencyService: CurrencyService
  ) {}

  // Shared with the header, the import goes into this account
  get activeAccount() {
    return this.accountService.activeAccount;
  }

  ngOnInit(): void {
    this.loadActiveAccount();
  }

  private loadActiveAccount(): void {
    this.accountService.loadActiveAccount().subscribe();
  }

  onFileSelected(event: Event): void {
    const target = event.target as HTMLInputElement;
    const file = target.files?.[0];

    if (!file) {
      return;
    }

    // Validate file
    if (!file.name.endsWith('.csv')) {
      this.error.set('Bitte wählen Sie eine CSV-Datei aus');
      return;
    }

    this.error.set(null);
    const reader = new FileReader();

    reader.onload = () => {
      this.csvContent.set(this.decode(reader.result as ArrayBuffer));
      this.updatePreview();
    };

    reader.onerror = () => {
      this.error.set('Fehler beim Lesen der Datei');
    };

    reader.readAsArrayBuffer(file);
    target.value = '';
  }

  // Many banks export ANSI instead of UTF-8
  private decode(buffer: ArrayBuffer): string {
    try {
      return new TextDecoder('utf-8', { fatal: true }).decode(buffer);
    } catch {
      return new TextDecoder('windows-1252').decode(buffer);
    }
  }

  setMapping(field: string, header: string): void {
    this.mappings.update(mappings => ({ ...mappings, [field]: header }));
    localStorage.setItem('mkb-import-mappings', JSON.stringify(this.mappings()));
    this.updatePreview();
  }

  // Keeps still matching selections, else uses the last used or a guessed column
  private suggestMappings(headers: string[]): boolean {
    const stored = JSON.parse(localStorage.getItem('mkb-import-mappings') ?? '{}');
    const current = this.mappings();
    const next: Record<string, string> = {};
    for (const field of this.mappingFields) {
      const header = [current[field.key], stored[field.key]].find(h => headers.includes(h))
        ?? headers.find(h => field.pattern.test(h));
      if (header) {
        next[field.key] = header;
      }
    }
    const changed = JSON.stringify(next) !== JSON.stringify(current);
    this.mappings.set(next);
    return changed;
  }

  updatePreview(): void {
    const content = this.csvContent();
    if (!content) {
      return;
    }

    this.isLoading.set(true);
    this.error.set(null);

    const config: ImportConfig = {
      separator: this.csvSeparator(),
      mappings: this.mappings(),
      autoDetectCategory: this.autoDetectCategory()
    };

    this.importService.previewImport(content, config).subscribe({
      next: (response: ImportResponse) => {
        this.previewData.set(response.bookings || []);
        this.headers.set(response.headers || []);
        this.currentStep.set(ImportStep.Preview);
        this.isLoading.set(false);
        if (this.suggestMappings(this.headers())) {
          this.updatePreview();
        }
      },
      error: (err) => {
        this.error.set('Fehler beim Vorschau: ' + (err.error?.message || 'Unbekannter Fehler'));
        this.isLoading.set(false);
      }
    });
  }

  confirmImport(): void {
    if (this.hasInvalidRows()) {
      this.error.set('Bitte beheben Sie die Fehler in der Vorschau');
      return;
    }
    this.currentStep.set(ImportStep.Confirm);
  }

  doImport(): void {
    const content = this.csvContent();
    if (!content) {
      return;
    }

    this.isLoading.set(true);
    this.error.set(null);

    const config: ImportConfig = {
      separator: this.csvSeparator(),
      mappings: this.mappings(),
      autoDetectCategory: this.autoDetectCategory()
    };

    this.importService.startImport(content, config).subscribe({
      next: (response: ImportResponse) => {
        this.isLoading.set(false);
        const done = this.validRowCount();
        const skipped = (response.bookings?.length || 0) - done;

        this.router.navigate(['/import-done'], {
          queryParams: { imported: done, skipped: skipped }
        });
      },
      error: (err) => {
        this.error.set('Fehler beim Import: ' + (err.error?.message || 'Unbekannter Fehler'));
        this.isLoading.set(false);
      }
    });
  }

  onSeparatorChange(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.csvSeparator.set(value);
    this.updatePreview();
  }

  onAutoDetectChange(event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;
    this.autoDetectCategory.set(checked);
    this.updatePreview();
  }

  goBack(): void {
    this.currentStep.set(ImportStep.FileSelect);
    this.csvContent.set(null);
    this.previewData.set([]);
    this.headers.set([]);
    this.mappings.set({});
    this.error.set(null);
  }

  goToPreview(): void {
    this.currentStep.set(ImportStep.Preview);
  }

  getRowStatus(row: any): string {
    if (row._invalid) return 'invalid';
    if (row._duplicate) return 'duplicate';
    return 'valid';
  }

  getRowStatusIcon(status: string): string {
    switch (status) {
      case 'valid':
        return 'check_circle';
      case 'invalid':
        return 'error';
      case 'duplicate':
        return 'warning';
      default:
        return 'help';
    }
  }
}
