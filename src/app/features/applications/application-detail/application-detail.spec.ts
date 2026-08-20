import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';

import { ApplicationDetail } from './application-detail';
import { JobApplications } from '../../../services/job-applications';
import type { JobApplication } from '../../../models/job-application';

describe('ApplicationDetail', () => {
  let component: ApplicationDetail;
  let fixture: ComponentFixture<ApplicationDetail>;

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
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApplicationDetail],
      providers: [
        provideRouter([]),
        {
          provide: JobApplications,
          useValue: jobApplicationsServiceMock,
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ApplicationDetail);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
