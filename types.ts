
export type UserRole = 'CLIENT' | 'TECHNICIAN' | 'ADMIN' | 'OWNER';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  company?: string;
}

export enum Urgency {
  NORMAL = 'Normal',
  PRIORITY = 'Priority',
  EMERGENCY = 'Emergency'
}

export enum JobStatus {
  SUBMITTED = 'Submitted',
  ASSIGNED = 'Assigned',
  IN_PROGRESS = 'In Progress',
  COMPLETED = 'Completed'
}

export interface Job {
  id: string;
  clientName: string;
  serviceType: string;
  location: string;
  timeWindow: string;
  urgency: Urgency;
  status: JobStatus;
  description?: string;
  technicianName?: string;
  eta?: string;
  slaDeadline?: string;
}
