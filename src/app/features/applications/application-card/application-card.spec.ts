import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { ApplicationCard } from './application-card';
import type { JobApplication } from '../../../models/job-application';

describe('ApplicationCard', () => {
  let component: ApplicationCard;
  let fixture: ComponentFixture<ApplicationCard>;

  const mockApplication: JobApplication = {
    id: 1,
    company: 'Test Company',
    position: 'Angular Developer',
    status: 'sent',
    applicationDate: '2026-08-20',
    notes: 'Candidatura di test',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApplicationCard],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(ApplicationCard);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('application', mockApplication);

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
