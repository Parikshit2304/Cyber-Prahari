export type UserRole = 'LEA' | 'FI' | 'I4C';

export type Severity = 'Low' | 'Medium' | 'High';

export type InterventionStatus = 'pending' | 'deployed' | 'completed';

export interface User {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  organization: string;
  phone?: string;
  isActive: boolean;
  createdAt: string;
}

export interface Hotspot {
  id: string;
  latitude: number;
  longitude: number;
  locationName: string;
  city: string;
  district: string;
  state: string;
  riskScore: number;
  confidenceScore: number;
  fraudType: string;
  severity: Severity;
  predictedAt: string;
  isActive: boolean;
  createdAt: string;
}

export interface Alert {
  id: string;
  hotspotId?: string;
  alertType: string;
  title: string;
  description: string;
  severity: Severity;
  targetRoles: UserRole[];
  isRead: boolean;
  createdBy?: string;
  createdAt: string;
}

export interface Intervention {
  id: string;
  hotspotId: string;
  leaOfficerId: string;
  status: InterventionStatus;
  actionTaken?: string;
  notes?: string;
  deployedAt?: string;
  completedAt?: string;
  createdAt: string;
}

export interface BlockedTransaction {
  id: string;
  hotspotId?: string;
  fiOfficerId: string;
  transactionId: string;
  amount: number;
  accountNumber: string;
  atmLocation: string;
  blockedAt: string;
  reason: string;
  createdAt: string;
}

export interface Broadcast {
  id: string;
  title: string;
  message: string;
  targetRoles: UserRole[];
  priority: Severity;
  createdBy: string;
  createdAt: string;
}

export interface AuditLog {
  id: string;
  userId: string;
  action: string;
  entityType: string;
  entityId?: string;
  details?: Record<string, unknown>;
  ipAddress?: string;
  createdAt: string;
}
