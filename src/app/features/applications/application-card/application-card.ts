import { Component, input, output } from '@angular/core';
import type { JobApplication } from '../../../models/job-application';
import { RouterLink } from '@angular/router';
import { StatusHighlight } from '../../../shared/directives/status-highlight';

@Component({
  selector: 'app-application-card',
  imports: [RouterLink, StatusHighlight],
  templateUrl: './application-card.html',
  styleUrl: './application-card.scss',
})
export class ApplicationCard {
  readonly application = input.required<JobApplication>();

  readonly deleteRequested = output<number>();

  requestDelete(): void {
    this.deleteRequested.emit(this.application().id);
  }
}
