import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { ApplicationList } from './application-list';
import { JobApplications } from '../../../services/job-applications';
import type { ApplicationStatus, JobApplication } from '../../../models/job-application';

describe('ApplicationList', () => {
  let component: ApplicationList;
  let fixture: ComponentFixture<ApplicationList>;

  const jobApplicationsServiceMock = {
    filteredApplications: signal<JobApplication[]>([]),
    statusFilter: signal<ApplicationStatus | 'all'>('all'),
    loading: signal(false),
    error: signal<string | null>(null),
    statistics: signal({
      total: 0,
      sent: 0,
      interview: 0,
      offer: 0,
      rejected: 0,
    }),

    removeApplication: (_id: number): void => {},
    setStatusFilter: (_status: ApplicationStatus | 'all'): void => {},
    setSearchTerm: (_searchTerm: string): void => {},
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApplicationList],
      providers: [
        provideRouter([]),
        {
          provide: JobApplications,
          useValue: jobApplicationsServiceMock,
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ApplicationList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
