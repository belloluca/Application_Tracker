import { Component, inject } from '@angular/core';
import { JobApplications } from '../../../services/job-applications';
import { ApplicationCard } from '../application-card/application-card';
import { ApplicationStatus } from '../../../models/job-application';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-application-list',
  imports: [ApplicationCard, RouterLink],
  templateUrl: './application-list.html',
  styleUrl: './application-list.scss',
})
export class ApplicationList {
  private readonly jobApplicationService = inject(JobApplications);

  readonly applications = this.jobApplicationService.filteredApplications;

  readonly selectedStatus = this.jobApplicationService.statusFilter;

  readonly loading = this.jobApplicationService.loading;

  readonly error = this.jobApplicationService.error;

  removeApplication(id: number): void {
    this.jobApplicationService.removeApplication(id);
  }

  setStatusFilter(status: ApplicationStatus | 'all'): void {
    this.jobApplicationService.setStatusFilter(status);
  }

  setSearchTerm(searchTerm: string): void {
    this.jobApplicationService.setSearchTerm(searchTerm);
  }

  readonly statistics = this.jobApplicationService.statistics;
}
