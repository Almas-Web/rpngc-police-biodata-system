"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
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
  SystemSettings,
} from "@/types";
import {
  initialPersonnel,
  initialDepartments,
  initialRanks,
  initialTransfers,
  initialPromotions,
  initialTrainings,
  initialAwards,
  initialDisciplinary,
  initialDocuments,
  initialUsers,
  initialLogs,
  initialNotifications,
} from "@/data/mockData";

const STORAGE_KEY = "rpngc_biodata_client_state_v1";

interface PersistedState {
  personnel: Personnel[];
  departments: Department[];
  ranks: Rank[];
  transfers: TransferRecord[];
  promotions: PromotionRecord[];
  trainings: TrainingProgram[];
  awards: AwardRecord[];
  disciplinary: DisciplinaryRecord[];
  documents: PersonnelDocument[];
  users: SystemUser[];
  logs: ActivityLog[];
  notifications: AppNotification[];
  settings: SystemSettings;
}

const defaultSettings: SystemSettings = {
  appName: "RPNGC BioData Portal",
  organizationName: "Royal Papua New Guinea Constabulary",
  contactEmail: "",
  contactPhone: "",
  timeZone: "Pacific/Port_Moresby (GMT+10)",
  dateFormat: "DD MMM YYYY",
  compactLayout: false,
  sidebarCollapsedDefault: false,
  emailAlerts: true,
  approvalAlerts: true,
  language: "English (PNG / Commonwealth)",
  rowsPerPage: 10,
};

interface AppContextType {
  personnel: Personnel[];
  addPersonnel: (p: Omit<Personnel, "id" | "serviceHistory">) => void;
  updatePersonnel: (id: string, p: Partial<Personnel>) => void;
  deletePersonnel: (id: string) => void;

  departments: Department[];
  addDepartment: (d: Omit<Department, "id" | "units">) => void;
  updateDepartment: (id: string, d: Partial<Department>) => void;
  deleteDepartment: (id: string) => void;

  ranks: Rank[];
  addRank: (r: Omit<Rank, "id">) => void;
  updateRank: (id: string, r: Partial<Rank>) => void;
  deleteRank: (id: string) => void;

  transfers: TransferRecord[];
  addTransfer: (t: Omit<TransferRecord, "id">) => void;
  updateTransferStatus: (id: string, status: "Approved" | "Rejected", approvedBy: string) => void;

  promotions: PromotionRecord[];
  addPromotion: (p: Omit<PromotionRecord, "id">) => void;
  updatePromotion: (id: string, p: Partial<PromotionRecord>) => void;

  trainings: TrainingProgram[];
  addTraining: (t: Omit<TrainingProgram, "id">) => void;
  updateTraining: (id: string, t: Partial<TrainingProgram>) => void;

  awards: AwardRecord[];
  addAward: (a: Omit<AwardRecord, "id">) => void;
  updateAward: (id: string, a: Partial<AwardRecord>) => void;
  deleteAward: (id: string) => void;

  disciplinary: DisciplinaryRecord[];
  addDisciplinary: (d: Omit<DisciplinaryRecord, "id">) => void;
  updateDisciplinary: (id: string, d: Partial<DisciplinaryRecord>) => void;

  documents: PersonnelDocument[];
  addDocument: (d: Omit<PersonnelDocument, "id">) => void;
  deleteDocument: (id: string) => void;

  users: SystemUser[];
  addUser: (u: Omit<SystemUser, "id" | "lastLogin">) => void;
  updateUser: (id: string, u: Partial<SystemUser>) => void;

  logs: ActivityLog[];
  addLog: (action: string, module: string, status?: "Success" | "Warning" | "Failed") => void;

  notifications: AppNotification[];
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;

  settings: SystemSettings;
  updateSettings: (s: Partial<SystemSettings>) => void;
  clearAllClientData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [personnel, setPersonnel] = useState<Personnel[]>(initialPersonnel);
  const [departments, setDepartments] = useState<Department[]>(initialDepartments);
  const [ranks, setRanks] = useState<Rank[]>(initialRanks);
  const [transfers, setTransfers] = useState<TransferRecord[]>(initialTransfers);
  const [promotions, setPromotions] = useState<PromotionRecord[]>(initialPromotions);
  const [trainings, setTrainings] = useState<TrainingProgram[]>(initialTrainings);
  const [awards, setAwards] = useState<AwardRecord[]>(initialAwards);
  const [disciplinary, setDisciplinary] = useState<DisciplinaryRecord[]>(initialDisciplinary);
  const [documents, setDocuments] = useState<PersonnelDocument[]>(initialDocuments);
  const [users, setUsers] = useState<SystemUser[]>(initialUsers);
  const [logs, setLogs] = useState<ActivityLog[]>(initialLogs);
  const [notifications, setNotifications] = useState<AppNotification[]>(initialNotifications);
  const [settings, setSettings] = useState<SystemSettings>(defaultSettings);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PersistedState>;
        if (parsed.personnel) setPersonnel(parsed.personnel);
        if (parsed.departments) setDepartments(parsed.departments);
        if (parsed.ranks) setRanks(parsed.ranks);
        if (parsed.transfers) setTransfers(parsed.transfers);
        if (parsed.promotions) setPromotions(parsed.promotions);
        if (parsed.trainings) setTrainings(parsed.trainings);
        if (parsed.awards) setAwards(parsed.awards);
        if (parsed.disciplinary) setDisciplinary(parsed.disciplinary);
        if (parsed.documents) setDocuments(parsed.documents);
        if (parsed.users) setUsers(parsed.users);
        if (parsed.logs) setLogs(parsed.logs);
        if (parsed.notifications) setNotifications(parsed.notifications);
        if (parsed.settings) setSettings({ ...defaultSettings, ...parsed.settings });
      }
    } catch {
      // ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      const payload: PersistedState = {
        personnel,
        departments,
        ranks,
        transfers,
        promotions,
        trainings,
        awards,
        disciplinary,
        documents,
        users,
        logs,
        notifications,
        settings,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore quota errors
    }
  }, [
    hydrated,
    personnel,
    departments,
    ranks,
    transfers,
    promotions,
    trainings,
    awards,
    disciplinary,
    documents,
    users,
    logs,
    notifications,
    settings,
  ]);

  const addLog = (action: string, module: string, status: "Success" | "Warning" | "Failed" = "Success") => {
    const now = new Date().toISOString().replace("T", " ").slice(0, 19);
    setLogs((prev) => [
      {
        id: `log-${Date.now()}`,
        userName: settings.organizationName || "System Operator",
        action,
        module,
        timestamp: now,
        ipAddress: "127.0.0.1",
        status,
      },
      ...prev,
    ]);
  };

  const pushNotification = (
    title: string,
    message: string,
    category: AppNotification["category"],
    link: string
  ) => {
    setNotifications((prev) => [
      {
        id: `n-${Date.now()}`,
        title,
        message,
        category,
        time: "Just now",
        read: false,
        link,
      },
      ...prev,
    ]);
  };

  const addPersonnel = (p: Omit<Personnel, "id" | "serviceHistory">) => {
    const newPerson: Personnel = {
      ...p,
      id: `p-${Date.now()}`,
      serviceHistory: [
        {
          id: `sh-${Date.now()}`,
          period: `${p.joiningDate.slice(0, 4)} - Present`,
          rank: p.rank,
          department: p.department,
          posting: p.currentPosting,
          remarks: "Initial bio-data record saved",
        },
      ],
    };
    setPersonnel((prev) => [newPerson, ...prev]);
    addLog(`Added Personnel ${p.fullName} (${p.policeId})`, "Personnel Management");
    pushNotification("New Personnel Saved", `${p.fullName} (${p.policeId}) added to registry.`, "Personnel", "/personnel");
  };

  const updatePersonnel = (id: string, updated: Partial<Personnel>) => {
    setPersonnel((prev) => prev.map((item) => (item.id === id ? { ...item, ...updated } : item)));
    addLog(`Updated Personnel ID ${id}`, "Personnel Management");
  };

  const deletePersonnel = (id: string) => {
    const target = personnel.find((p) => p.id === id);
    setPersonnel((prev) => prev.filter((item) => item.id !== id));
    addLog(`Deleted Personnel ${target?.fullName ?? id}`, "Personnel Management", "Warning");
  };

  const addDepartment = (d: Omit<Department, "id" | "units">) => {
    setDepartments((prev) => [{ ...d, id: `dept-${Date.now()}`, units: [] }, ...prev]);
    addLog(`Created Department ${d.name}`, "Departments & Units");
  };

  const updateDepartment = (id: string, d: Partial<Department>) => {
    setDepartments((prev) => prev.map((item) => (item.id === id ? { ...item, ...d } : item)));
    addLog(`Updated Department ${id}`, "Departments & Units");
  };

  const deleteDepartment = (id: string) => {
    setDepartments((prev) => prev.filter((item) => item.id !== id));
    addLog(`Deleted Department ${id}`, "Departments & Units", "Warning");
  };

  const addRank = (r: Omit<Rank, "id">) => {
    setRanks((prev) => [...prev, { ...r, id: `r-${Date.now()}` }].sort((a, b) => a.level - b.level));
    addLog(`Added Rank ${r.name}`, "Ranks Management");
  };

  const updateRank = (id: string, r: Partial<Rank>) => {
    setRanks((prev) => prev.map((item) => (item.id === id ? { ...item, ...r } : item)).sort((a, b) => a.level - b.level));
    addLog(`Updated Rank ${id}`, "Ranks Management");
  };

  const deleteRank = (id: string) => {
    setRanks((prev) => prev.filter((item) => item.id !== id));
    addLog(`Deleted Rank ${id}`, "Ranks Management", "Warning");
  };

  const addTransfer = (t: Omit<TransferRecord, "id">) => {
    setTransfers((prev) => [{ ...t, id: `tr-${Date.now()}` }, ...prev]);
    addLog(`Submitted Transfer for ${t.personnelName}`, "Transfers & Postings");
    pushNotification("Transfer Record Created", `${t.personnelName} (${t.policeId}) transfer saved.`, "Transfer", "/transfers");
  };

  const updateTransferStatus = (id: string, status: "Approved" | "Rejected", approvedBy: string) => {
    setTransfers((prev) => prev.map((t) => (t.id === id ? { ...t, status, approvedBy } : t)));
    addLog(`Marked Transfer ${id} as ${status}`, "Transfers & Postings");
  };

  const addPromotion = (p: Omit<PromotionRecord, "id">) => {
    setPromotions((prev) => [{ ...p, id: `pr-${Date.now()}` }, ...prev]);
    addLog(`Submitted Promotion for ${p.personnelName}`, "Promotions");
    pushNotification("Promotion Record Saved", `${p.personnelName} (${p.policeId}) promotion saved.`, "Promotion", "/promotions");
  };

  const updatePromotion = (id: string, p: Partial<PromotionRecord>) => {
    setPromotions((prev) => prev.map((item) => (item.id === id ? { ...item, ...p } : item)));
    addLog(`Updated Promotion ${id}`, "Promotions");
  };

  const addTraining = (t: Omit<TrainingProgram, "id">) => {
    setTrainings((prev) => [{ ...t, id: `trn-${Date.now()}` }, ...prev]);
    addLog(`Saved Training: ${t.name}`, "Education & Training");
    pushNotification("Training Program Saved", `${t.name} added to training schedule.`, "Training", "/training");
  };

  const updateTraining = (id: string, t: Partial<TrainingProgram>) => {
    setTrainings((prev) => prev.map((item) => (item.id === id ? { ...item, ...t } : item)));
    addLog(`Updated Training ${id}`, "Education & Training");
  };

  const addAward = (a: Omit<AwardRecord, "id">) => {
    setAwards((prev) => [{ ...a, id: `aw-${Date.now()}` }, ...prev]);
    addLog(`Recorded Award for ${a.personnelName}`, "Awards & Achievements");
  };

  const updateAward = (id: string, a: Partial<AwardRecord>) => {
    setAwards((prev) => prev.map((item) => (item.id === id ? { ...item, ...a } : item)));
    addLog(`Updated Award ${id}`, "Awards & Achievements");
  };

  const deleteAward = (id: string) => {
    setAwards((prev) => prev.filter((item) => item.id !== id));
    addLog(`Removed Award ${id}`, "Awards & Achievements", "Warning");
  };

  const addDisciplinary = (d: Omit<DisciplinaryRecord, "id">) => {
    setDisciplinary((prev) => [{ ...d, id: `dr-${Date.now()}` }, ...prev]);
    addLog(`Logged Disciplinary Record for ${d.personnelName}`, "Disciplinary Records", "Warning");
  };

  const updateDisciplinary = (id: string, d: Partial<DisciplinaryRecord>) => {
    setDisciplinary((prev) => prev.map((item) => (item.id === id ? { ...item, ...d } : item)));
    addLog(`Updated Disciplinary Record ${id}`, "Disciplinary Records");
  };

  const addDocument = (d: Omit<PersonnelDocument, "id">) => {
    setDocuments((prev) => [{ ...d, id: `doc-${Date.now()}` }, ...prev]);
    addLog(`Saved Document ${d.name}`, "Documents Management");
    pushNotification("Document Saved", `${d.name} added to documents registry.`, "Document", "/documents");
  };

  const deleteDocument = (id: string) => {
    setDocuments((prev) => prev.filter((item) => item.id !== id));
    addLog(`Deleted Document ${id}`, "Documents Management", "Warning");
  };

  const addUser = (u: Omit<SystemUser, "id" | "lastLogin">) => {
    setUsers((prev) => [{ ...u, id: `u-${Date.now()}`, lastLogin: "Not logged in yet" }, ...prev]);
    addLog(`Created System User ${u.username}`, "User Management");
  };

  const updateUser = (id: string, u: Partial<SystemUser>) => {
    setUsers((prev) => prev.map((item) => (item.id === id ? { ...item, ...u } : item)));
    addLog(`Updated User ${id}`, "User Management");
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const updateSettings = (s: Partial<SystemSettings>) => {
    setSettings((prev) => ({ ...prev, ...s }));
    addLog("Updated System Settings", "Settings");
  };

  const clearAllClientData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setPersonnel([]);
    setDepartments([]);
    setRanks([]);
    setTransfers([]);
    setPromotions([]);
    setTrainings([]);
    setAwards([]);
    setDisciplinary([]);
    setDocuments([]);
    setUsers([]);
    setLogs([]);
    setNotifications([]);
    setSettings(defaultSettings);
  };

  return (
    <AppContext.Provider
      value={{
        personnel,
        addPersonnel,
        updatePersonnel,
        deletePersonnel,
        departments,
        addDepartment,
        updateDepartment,
        deleteDepartment,
        ranks,
        addRank,
        updateRank,
        deleteRank,
        transfers,
        addTransfer,
        updateTransferStatus,
        promotions,
        addPromotion,
        updatePromotion,
        trainings,
        addTraining,
        updateTraining,
        awards,
        addAward,
        updateAward,
        deleteAward,
        disciplinary,
        addDisciplinary,
        updateDisciplinary,
        documents,
        addDocument,
        deleteDocument,
        users,
        addUser,
        updateUser,
        logs,
        addLog,
        notifications,
        markNotificationRead,
        markAllNotificationsRead,
        settings,
        updateSettings,
        clearAllClientData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}