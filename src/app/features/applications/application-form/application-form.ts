import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import type { ApplicationStatus, JobApplication } from '../../../models/job-application';
import { JobApplications } from '../../../services/job-applications';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-application-form',
  imports: [ReactiveFormsModule],
  templateUrl: './application-form.html',
  styleUrl: './application-form.scss',
})
export class ApplicationForm {
  private readonly formBuilder = inject(FormBuilder);

  readonly applicationForm = this.formBuilder.nonNullable.group({
    company: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
    position: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
    status: this.formBuilder.nonNullable.control<ApplicationStatus>('sent', Validators.required),
    applicationDate: ['', Validators.required],
    notes: ['', Validators.maxLength(500)],
  });

  private readonly jobApplicationsService = inject(JobApplications);
  private readonly router = inject(Router);

  onSubmit(): void {
    if (this.applicationForm.invalid) {
      this.applicationForm.markAllAsTouched();
      return;
    }

    const formValue = this.applicationForm.getRawValue();

    if (this.isEditMode && this.applicationId !== null) {
      const updateApplication: JobApplication = {
        id: this.applicationId,
        ...formValue,
      };

      this.jobApplicationsService.updateApplication(updateApplication).subscribe({
        next: () => {
          void this.router.navigate(['/applications']);
        },
        error: (error) => {
          console.error('Errore durante la modifica della candidatura:', error);
        },
      });
      return;
    }

    this.jobApplicationsService.addApplication(formValue).subscribe({
      next: () => {
        void this.router.navigate(['/applications']);
      },
      error: (error) => {
        console.error('Errore durante la creazione della candidatura:', error);
      },
    });
  }

  private readonly route = inject(ActivatedRoute);

  private readonly applicationIdParam = this.route.snapshot.paramMap.get('id');

  private readonly applicationId = this.applicationIdParam ? Number(this.applicationIdParam) : null;

  readonly isEditMode = this.applicationId !== null;

  constructor() {
    if (this.applicationId === null) {
      return;
    }
    this.jobApplicationsService.getApplicationById(this.applicationId).subscribe({
      next: (application) => {
        this.applicationForm.patchValue({
          company: application.company,
          position: application.position,
          status: application.status,
          applicationDate: application.applicationDate,
          notes: application.notes ?? '',
        });
      },
      error: (error) => {
        console.error('Errore durante il caricamento della candidatura:', error);
      },
    });
  }
}
