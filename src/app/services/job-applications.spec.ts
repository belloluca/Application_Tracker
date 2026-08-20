import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { JobApplications } from './job-applications';
import type { JobApplication } from '../models/job-application';

describe('JobApplications', () => {
  let service: JobApplications;
  let httpTesting: HttpTestingController;

  const mockApplications: JobApplication[] = [
    {
      id: 1,
      company: 'Test Company',
      position: 'Angular Developer',
      status: 'sent',
      applicationDate: '2026-08-20',
      notes: 'Candidatura di test',
    },
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });

    service = TestBed.inject(JobApplications);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it('should load applications from the API', () => {
    const request = httpTesting.expectOne('http://localhost:3000/applications');

    expect(request.request.method).toBe('GET');

    request.flush(mockApplications);

    expect(service.applications()).toEqual(mockApplications);
    expect(service.loading()).toBe(false);
    expect(service.error()).toBeNull();
  });

  it('should delete an application', () => {
    const loadRequest = httpTesting.expectOne('http://localhost:3000/applications');

    loadRequest.flush(mockApplications);

    service.removeApplication(1);

    const deleteRequest = httpTesting.expectOne('http://localhost:3000/applications/1');

    expect(deleteRequest.request.method).toBe('DELETE');

    deleteRequest.flush({});

    expect(service.applications()).toEqual([]);
  });
});
