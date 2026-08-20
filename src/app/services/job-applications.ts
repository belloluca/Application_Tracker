import { Injectable, signal, computed, inject } from '@angular/core';
import type {
  JobApplication,
  ApplicationStatus,
  NewJobApplication,
} from '../models/job-application';
import { HttpClient } from '@angular/common/http';
import { tap, type Observable } from 'rxjs';
import { createApplication } from '@angular/platform-browser';

@Injectable({
  providedIn: 'root',
})
export class JobApplications {
  private readonly applicationsSignal = signal<JobApplication[]>([]);

  private readonly loadingSignal = signal(false);
  readonly loading = this.loadingSignal.asReadonly();

  private readonly errorSignal = signal<string | null>(null);
  readonly error = this.errorSignal.asReadonly();

  readonly applications = this.applicationsSignal.asReadonly();

  private readonly statusFilterSignal = signal<ApplicationStatus | 'all'>('all');

  readonly statusFilter = this.statusFilterSignal.asReadonly();

  readonly filteredApplications = computed(() => {
    const selectedStatus = this.statusFilterSignal();
    const searchTerm = this.searchTermSignal().trim().toLocaleLowerCase();

    return this.applicationsSignal().filter((application) => {
      const matchesStatus = selectedStatus === 'all' || application.status === selectedStatus;

      const matchesSearch =
        application.company.toLocaleLowerCase().includes(searchTerm) ||
        application.position.toLocaleLowerCase().includes(searchTerm);

      return matchesStatus && matchesSearch;
    });
  });

  removeApplication(id: number): void {
    const url = `${this.apiUrl}/${id}`;

    this.http.delete(url).subscribe({
      next: () => {
        this.applicationsSignal.update((applications) =>
          applications.filter((application) => application.id !== id),
        );
      },
      error: (error) => {
        console.error('Errore durante l’eliminazione della candidatura:', error);
        this.errorSignal.set('Non è stato possibile eliminare la candidatura.');
      },
    });
  }

  setStatusFilter(status: ApplicationStatus | 'all'): void {
    this.statusFilterSignal.set(status);
  }

  private readonly searchTermSignal = signal('');

  readonly searchTerm = this.searchTermSignal.asReadonly();

  setSearchTerm(searchTerm: string): void {
    this.searchTermSignal.set(searchTerm);
  }

  addApplication(application: NewJobApplication): Observable<JobApplication> {
    return this.http.post<JobApplication>(this.apiUrl, application).pipe(
      tap((createApplication) => {
        this.applicationsSignal.update((applications) => [...applications, createApplication]);
      }),
    );
  }

  getApplicationById(id: number): Observable<JobApplication> {
    const url = `${this.apiUrl}/${id}`;

    return this.http.get<JobApplication>(url);
  }

  updateApplication(updateApplication: JobApplication): Observable<JobApplication> {
    const url = `${this.apiUrl}/${updateApplication.id}`;

    return this.http.put<JobApplication>(url, updateApplication).pipe(
      tap((savedApplication) => {
        this.applicationsSignal.update((applications) =>
          applications.map((application) =>
            application.id === savedApplication.id ? savedApplication : application,
          ),
        );
      }),
    );
  }

  private readonly http = inject(HttpClient);

  private readonly apiUrl = 'http://localhost:3000/applications';

  constructor() {
    this.loadApplications();
  }

  loadApplications(): void {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);

    this.http.get<JobApplication[]>(this.apiUrl).subscribe({
      next: (applications) => {
        console.log('Candidature ricevute:', applications);

        this.applicationsSignal.set(applications);
        this.loadingSignal.set(false);
      },
      error: (error) => {
        console.error('Errore HTTP:', error);

        this.errorSignal.set('Non è stato possibile caricare le candidature.');

        this.loadingSignal.set(false);
      },
    });
  }

  readonly statistics = computed(() => {
    const applications = this.applicationsSignal();

    return {
      total: applications.length,
      sent: applications.filter((application) => application.status === 'sent').length,
      interview: applications.filter((application) => application.status === 'interview').length,
      offer: applications.filter((application) => application.status === 'offer').length,
      rejected: applications.filter((application) => application.status === 'rejected').length,
    };
  });
}
