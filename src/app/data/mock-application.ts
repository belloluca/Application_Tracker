import type { JobApplication } from '../models/job-application';

export const MOCK_APPLICATIONS: JobApplication[] = [
  {
    id: 1,
    company: 'Tech Solutions',
    position: 'Junior Angular Developer',
    status: 'sent',
    applicationDate: '2026-08-10',
    notes: 'Candidatura inviata tramite LinkedIn',
  },
  {
    id: 2,
    company: 'Google',
    position: 'Junior React Developer',
    status: 'interview',
    applicationDate: '2026-05-22',
    notes: 'Candidatura inviata tramite LinkedIn',
  },
  {
    id: 3,
    company: 'Anthropic',
    position: 'Junior Vue Developer',
    status: 'rejected',
    applicationDate: '2026-12-11',
    notes: 'Candidatura inviata tramite LinkedIn',
  },
  {
    id: 3,
    company: 'LinkSpace',
    position: 'Junior TypeScript Developer',
    status: 'offer',
    applicationDate: '2025-12-11',
    notes: 'Candidatura inviata tramite LinkedIn',
  },
];
