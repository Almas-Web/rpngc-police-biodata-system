export type EmploymentStatus = "Active" | "On Leave" | "Suspended" | "Inactive" | "Retired";
export type EmploymentType = "Permanent" | "Contract" | "Probation" | "Reserve";
export type ApprovalStatus = "Pending" | "Approved" | "Rejected";
export type UserRole = "Super Admin" | "Administrator" | "Data Entry Operator" | "Officer" | "Viewer";

export interface ServiceHistoryItem {
  id: string;
  period: string;
  rank: string;
  department: string;
  posting: string;
  remarks: string;
}

export interface Personnel {
  id: string;
  policeId: string;
  fullName: string;
  fatherName: string;
  motherName: string;
  dob: string;
  gender: "Male" | "Female" | "Other";
  bloodGroup: string;
  maritalStatus: "Single" | "Married" | "Divorced" | "Widowed";
  nationality: string;
  nationalId: string;
  photoUrl?: string;
  phone: string;
  email: string;
  presentAddress: string;
  permanentAddress: string;
  emergencyContact: string;
  emergencyRelationship: string;
  rank: string;
  department: string;
  unit: string;
  currentPosting: string;
  joiningDate: string;
  employmentType: EmploymentType;
  status: EmploymentStatus;
  reportingOfficer: string;
  highestQualification: string;
  institution: string;
  passingYear: string;
  additionalQualifications: string;
  spouseName?: string;
  childrenCount: number;
  emergencyFamilyContact: string;
  remarks?: string;
  notes?: string;
  serviceHistory: ServiceHistoryItem[];
}

export interface Unit {
  id: string;
  name: string;
  code: string;
  head: string;
  personnelCount: number;
  status: "Active" | "Inactive";
}

export interface Department {
  id: string;
  name: string;
  code: string;
  head: string;
  totalPersonnel: number;
  description: string;
  status: "Active" | "Inactive";
  units: Unit[];
}

export interface Rank {
  id: string;
  name: string;
  code: string;
  level: number;
  category: "Executive Command" | "Gazetted Officer" | "Inspectorate" | "Non-Commissioned Officer" | "Constabulary";
  description: string;
  totalPersonnel: number;
}

export interface TransferRecord {
  id: string;
  personnelId: string;
  personnelName: string;
  policeId: string;
  previousDepartment: string;
  previousPosting: string;
  newDepartment: string;
  newPosting: string;
  transferDate: string;
  reason: string;
  status: ApprovalStatus;
  approvedBy: string;
}

export interface PromotionRecord {
  id: string;
  personnelId: string;
  personnelName: string;
  policeId: string;
  previousRank: string;
  newRank: string;
  previousRankDate: string;
  promotionDate: string;
  reason: string;
  status: ApprovalStatus;
  remarks: string;
}

export interface TrainingProgram {
  id: string;
  name: string;
  category: "Tactical & Operations" | "Leadership & Command" | "Forensics & Cyber" | "Community Policing" | "Legal & Human Rights";
  location: string;
  startDate: string;
  endDate: string;
  institution: string;
  participantIds: string[];
  status: "Upcoming" | "Ongoing" | "Completed";
}

export interface AwardRecord {
  id: string;
  personnelId: string;
  personnelName: string;
  policeId: string;
  title: string;
  category: "Gallantry & Bravery" | "Distinguished Service" | "Long Service" | "Community Excellence" | "Special Commendation";
  awardDate: string;
  issuingAuthority: string;
  description: string;
}

export interface DisciplinaryRecord {
  id: string;
  personnelId: string;
  personnelName: string;
  policeId: string;
  category: "Code of Conduct" | "Dereliction of Duty" | "Procedural Breach" | "Administrative Inquiry";
  incidentDate: string;
  description: string;
  status: "Under Investigation" | "Resolved" | "Cleared" | "Sanctioned";
  resolution: string;
  remarks: string;
}

export type DocumentCategory =
  | "Identity Documents"
  | "Appointment Letters"
  | "Service Certificates"
  | "Training Certificates"
  | "Promotion Letters"
  | "Transfer Orders"
  | "Other Documents";

export interface PersonnelDocument {
  id: string;
  name: string;
  personnelId: string;
  personnelName: string;
  policeId: string;
  type: DocumentCategory;
  uploadDate: string;
  fileType: "PDF" | "DOCX" | "JPG" | "PNG";
  fileSize: string;
  summary: string;
}

export interface SystemUser {
  id: string;
  name: string;
  email: string;
  username: string;
  role: UserRole;
  department: string;
  status: "Active" | "Inactive";
  lastLogin: string;
}

export interface ActivityLog {
  id: string;
  userName: string;
  action: string;
  module: string;
  timestamp: string;
  ipAddress: string;
  status: "Success" | "Warning" | "Failed";
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  category: "Personnel" | "Transfer" | "Promotion" | "Training" | "Document";
  time: string;
  read: boolean;
  link: string;
}

export interface SystemSettings {
  appName: string;
  organizationName: string;
  contactEmail: string;
  contactPhone: string;
  timeZone: string;
  dateFormat: string;
  compactLayout: boolean;
  sidebarCollapsedDefault: boolean;
  emailAlerts: boolean;
  approvalAlerts: boolean;
  language: string;
  rowsPerPage: number;
}