import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { JobApplications } from '../../../services/job-applications';
import { JobApplication } from '../../../models/job-application';

@Component({
  selector: 'app-application-detail',
  imports: [RouterLink],
  templateUrl: './application-detail.html',
  styleUrl: './application-detail.scss',
})
export class ApplicationDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly jobApplicationService = inject(JobApplications);

  private readonly applicationId = Number(this.route.snapshot.paramMap.get('id'));

  readonly application = signal<JobApplication | null>(null);
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);

  constructor() {
    if (!Number.isInteger(this.applicationId) || this.applicationId <= 0) {
      this.error.set('Identificativo della candidatura non valido.');
      this.loading.set(false);
      return;
    }

    this.jobApplicationService.getApplicationById(this.applicationId).subscribe({
      next: (application) => {
        this.application.set(application);
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Errore durante il caricamento del dettaglio:', error);

        this.error.set('Candidatura non trovata.');
        this.loading.set(false);
      },
    });
  }
}
