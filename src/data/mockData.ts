import {
  Personnel,
  Department,
  Rank,
  TransferRecord,
  PromotionRecord,
  TrainingProgram,
  AwardRecord,
  DisciplinaryRecord,
  PersonnelDocument,
  SystemUser,
  ActivityLog,
  AppNotification,
} from "@/types";

export const initialPersonnel: Personnel[] = [];
export const initialDepartments: Department[] = [];
export const initialRanks: Rank[] = [];
export const initialTransfers: TransferRecord[] = [];
export const initialPromotions: PromotionRecord[] = [];
export const initialTrainings: TrainingProgram[] = [];
export const initialAwards: AwardRecord[] = [];
export const initialDisciplinary: DisciplinaryRecord[] = [];
export const initialDocuments: PersonnelDocument[] = [];
export const initialUsers: SystemUser[] = [];
export const initialLogs: ActivityLog[] = [];
export const initialNotifications: AppNotification[] = [];

export const chartGrowthData = [
  { year: "2021", active: 0, total: 0 },
  { year: "2022", active: 0, total: 0 },
  { year: "2023", active: 0, total: 0 },
  { year: "2024", active: 0, total: 0 },
  { year: "2025", active: 0, total: 0 },
  { year: "2026", active: 0, total: 0 },
];

export const chartRecruitmentData = [
  { month: "Jan", recruits: 0 },
  { month: "Feb", recruits: 0 },
  { month: "Mar", recruits: 0 },
  { month: "Apr", recruits: 0 },
  { month: "May", recruits: 0 },
  { month: "Jun", recruits: 0 },
  { month: "Jul", recruits: 0 },
  { month: "Aug", recruits: 0 },
  { month: "Sep", recruits: 0 },
  { month: "Oct", recruits: 0 },
  { month: "Nov", recruits: 0 },
  { month: "Dec", recruits: 0 },
];