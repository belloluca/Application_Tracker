import { Directive, input } from '@angular/core';
import { ApplicationStatus } from '../../models/job-application';

@Directive({
  selector: '[appStatusHighlight]',
  host: {
    '[class.status-sent]': "appStatusHighlight() === 'sent'",
    '[class.status-interview]': "appStatusHighlight() === 'interview'",
    '[class.status-offer]': "appStatusHighlight() === 'offer'",
    '[class.status-rejected]': "appStatusHighlight() === 'rejected'",
  },
})
export class StatusHighlight {
  readonly appStatusHighlight = input.required<ApplicationStatus>();
}
