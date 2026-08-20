export type ApplicationStatus = 'sent' | 'interview' | 'offer' | 'rejected';

export interface JobApplication {
  id: number;
  company: string;
  position: string;
  status: ApplicationStatus;
  applicationDate: string;
  notes?: string;
}

export type NewJobApplication = Omit<JobApplication, 'id'>;
