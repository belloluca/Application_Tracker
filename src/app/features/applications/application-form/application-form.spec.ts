import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';

import { ApplicationForm } from './application-form';
import { JobApplications } from '../../../services/job-applications';
import type { JobApplication, NewJobApplication } from '../../../models/job-application';

describe('ApplicationForm', () => {
  let component: ApplicationForm;
  let fixture: ComponentFixture<ApplicationForm>;

  const mockApplication: JobApplication = {
    id: 1,
    company: 'Test Company',
    position: 'Angular Developer',
    status: 'sent',
    applicationDate: '2026-08-20',
    notes: 'Candidatura di test',
  };

  const jobApplicationsServiceMock = {
    getApplicationById: (_id: number) => of(mockApplication),

    addApplication: (application: NewJobApplication) =>
      of<JobApplication>({
        id: 1,
        ...application,
      }),

    updateApplication: (application: JobApplication) => of(application),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApplicationForm],
      providers: [
        provideRouter([]),
        {
          provide: JobApplications,
          useValue: jobApplicationsServiceMock,
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ApplicationForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
