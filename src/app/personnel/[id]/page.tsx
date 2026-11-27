"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  Edit,
  Printer,
  ArrowLeft,
  Phone,
  Mail,
  MapPin,
  Shield,
  User,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

const TABS = [
  "Overview",
  "Personal Information",
  "Professional Information",
  "Service History",
  "Transfer History",
  "Promotion History",
  "Education & Training",
  "Family Information",
  "Awards",
  "Documents",
] as const;

export default function PersonnelProfilePage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { personnel, transfers, promotions, trainings, awards, documents } = useApp();
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>("Overview");

  const person = personnel.find((p) => p.id === params.id);

  if (!person) {
    return (
      <div className="bg-white p-10 rounded-xl border border-slate-200 text-center space-y-3">
        <h2 className="text-base font-bold text-slate-900">Personnel Record Not Found</h2>
        <p className="text-xs text-slate-500">The requested profile does not exist or has been removed.</p>
        <Link
          href="/personnel"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Personnel List
        </Link>
      </div>
    );
  }

  const personTransfers = transfers.filter((t) => t.personnelId === person.id || t.policeId === person.policeId);
  const personPromotions = promotions.filter((p) => p.personnelId === person.id || p.policeId === person.policeId);
  const personTrainings = trainings.filter((tr) => tr.participantIds.includes(person.id));
  const personAwards = awards.filter((a) => a.personnelId === person.id || a.policeId === person.policeId);
  const personDocs = documents.filter((d) => d.personnelId === person.id || d.policeId === person.policeId);

  return (
    <div className="print-only-full space-y-6">
      {/* Top Action Bar */}
      <div className="no-print flex items-center justify-between">
        <button
          onClick={() => router.push("/personnel")}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#1D4ED8]"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Personnel List
        </button>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700"
          >
            <Printer className="w-3.5 h-3.5" />
            Print Profile
          </button>
          <Link
            href={`/personnel/${person.id}/edit`}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1D4ED8] hover:bg-blue-800 text-xs font-semibold text-white"
          >
            <Edit className="w-3.5 h-3.5" />
            Edit Profile
          </Link>
        </div>
      </div>

      {/* Profile Header Card */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
          {person.photoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={person.photoUrl}
              alt={person.fullName}
              className="w-20 h-20 rounded-2xl object-cover border border-slate-200 shrink-0"
            />
          ) : (
            <div className="w-20 h-20 rounded-2xl bg-[#172554] text-white font-bold text-2xl flex items-center justify-center shrink-0">
              {person.fullName.slice(0, 2).toUpperCase()}
            </div>
          )}

          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900">{person.fullName}</h1>
              <span className="px-2.5 py-0.5 rounded bg-blue-50 text-[#1D4ED8] font-mono text-xs font-bold">
                {person.policeId}
              </span>
              <span
                className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                  person.status === "Active"
                    ? "bg-emerald-50 text-[#059669]"
                    : person.status === "On Leave"
                    ? "bg-amber-50 text-[#D97706]"
                    : "bg-red-50 text-[#DC2626]"
                }`}
              >
                {person.status}
              </span>
            </div>
            <p className="text-sm font-semibold text-slate-700 mt-1">
              {person.rank} • {person.department} ({person.unit})
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 mt-2">
              <span className="inline-flex items-center gap-1">
                <Phone className="w-3.5 h-3.5" /> {person.phone}
              </span>
              <span className="inline-flex items-center gap-1">
                <Mail className="w-3.5 h-3.5" /> {person.email}
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" /> {person.currentPosting}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 10 Profile Tabs */}
      <div className="no-print bg-white rounded-xl border border-slate-200 p-2 flex items-center gap-1 overflow-x-auto">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
              activeTab === tab ? "bg-[#1D4ED8] text-white" : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        {activeTab === "Overview" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 text-xs">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70">
              <p className="text-slate-500 font-medium">Current Rank & Unit</p>
              <p className="text-sm font-bold text-slate-900 mt-1">{person.rank}</p>
              <p className="text-slate-600 mt-0.5">{person.unit}</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70">
              <p className="text-slate-500 font-medium">Department & Posting</p>
              <p className="text-sm font-bold text-slate-900 mt-1">{person.department}</p>
              <p className="text-slate-600 mt-0.5">{person.currentPosting}</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70">
              <p className="text-slate-500 font-medium">Joining Date & Type</p>
              <p className="text-sm font-bold text-slate-900 mt-1">{person.joiningDate}</p>
              <p className="text-slate-600 mt-0.5">{person.employmentType}</p>
            </div>
            <div className="md:col-span-2 lg:col-span-3 pt-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Remarks & Notes</h3>
              <p className="text-slate-700 bg-slate-50 p-4 rounded-xl border border-slate-200/70">
                {person.remarks || person.notes || "No additional remarks recorded."}
              </p>
            </div>
          </div>
        )}

        {activeTab === "Personal Information" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
            <div><span className="text-slate-500 block">Full Name</span><strong className="text-slate-900">{person.fullName}</strong></div>
            <div><span className="text-slate-500 block">Father's Name</span><strong className="text-slate-900">{person.fatherName}</strong></div>
            <div><span className="text-slate-500 block">Mother's Name</span><strong className="text-slate-900">{person.motherName}</strong></div>
            <div><span className="text-slate-500 block">Date of Birth</span><strong className="text-slate-900">{person.dob}</strong></div>
            <div><span className="text-slate-500 block">Gender</span><strong className="text-slate-900">{person.gender}</strong></div>
            <div><span className="text-slate-500 block">Blood Group</span><strong className="text-slate-900">{person.bloodGroup}</strong></div>
            <div><span className="text-slate-500 block">Marital Status</span><strong className="text-slate-900">{person.maritalStatus}</strong></div>
            <div><span className="text-slate-500 block">Nationality</span><strong className="text-slate-900">{person.nationality}</strong></div>
            <div><span className="text-slate-500 block">National ID</span><strong className="text-slate-900">{person.nationalId}</strong></div>
            <div><span className="text-slate-500 block">Present Address</span><strong className="text-slate-900">{person.presentAddress}</strong></div>
            <div><span className="text-slate-500 block">Permanent Address</span><strong className="text-slate-900">{person.permanentAddress}</strong></div>
            <div><span className="text-slate-500 block">Emergency Contact</span><strong className="text-slate-900">{person.emergencyContact} ({person.emergencyRelationship})</strong></div>
          </div>
        )}

        {activeTab === "Professional Information" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
            <div><span className="text-slate-500 block">Police ID</span><strong className="font-mono text-[#1D4ED8]">{person.policeId}</strong></div>
            <div><span className="text-slate-500 block">Rank</span><strong className="text-slate-900">{person.rank}</strong></div>
            <div><span className="text-slate-500 block">Department</span><strong className="text-slate-900">{person.department}</strong></div>
            <div><span className="text-slate-500 block">Unit</span><strong className="text-slate-900">{person.unit}</strong></div>
            <div><span className="text-slate-500 block">Current Posting</span><strong className="text-slate-900">{person.currentPosting}</strong></div>
            <div><span className="text-slate-500 block">Joining Date</span><strong className="text-slate-900">{person.joiningDate}</strong></div>
            <div><span className="text-slate-500 block">Employment Type</span><strong className="text-slate-900">{person.employmentType}</strong></div>
            <div><span className="text-slate-500 block">Status</span><strong className="text-slate-900">{person.status}</strong></div>
            <div><span className="text-slate-500 block">Reporting Officer</span><strong className="text-slate-900">{person.reportingOfficer}</strong></div>
          </div>
        )}

        {activeTab === "Service History" && (
          <div className="space-y-3">
            {person.serviceHistory.map((item) => (
              <div key={item.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 text-xs">
                <div className="flex items-center justify-between font-bold text-slate-900">
                  <span>{item.rank} — {item.department}</span>
                  <span className="text-[#1D4ED8]">{item.period}</span>
                </div>
                <p className="text-slate-600 mt-1">Posting: {item.posting}</p>
                <p className="text-slate-500 mt-0.5">{item.remarks}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === "Transfer History" && (
          personTransfers.length === 0 ? (
            <p className="text-xs text-slate-500">No transfer records linked to this officer.</p>
          ) : (
            <div className="space-y-2.5 text-xs">
              {personTransfers.map((t) => (
                <div key={t.id} className="p-3.5 rounded-lg border border-slate-200 flex items-center justify-between">
                  <div>
                    <p className="font-bold text-slate-900">{t.previousPosting} → {t.newPosting}</p>
                    <p className="text-slate-500">{t.transferDate} • {t.reason}</p>
                  </div>
                  <span className="font-semibold text-[#1D4ED8]">{t.status}</span>
                </div>
              ))}
            </div>
          )
        )}

        {activeTab === "Promotion History" && (
          personPromotions.length === 0 ? (
            <p className="text-xs text-slate-500">No promotion records linked to this officer.</p>
          ) : (
            <div className="space-y-2.5 text-xs">
              {personPromotions.map((pr) => (
                <div key={pr.id} className="p-3.5 rounded-lg border border-slate-200 flex items-center justify-between">
                  <div>
                    <p className="font-bold text-slate-900">{pr.previousRank} → {pr.newRank}</p>
                    <p className="text-slate-500">Effective: {pr.promotionDate} • {pr.reason}</p>
                  </div>
                  <span className="font-semibold text-[#059669]">{pr.status}</span>
                </div>
              ))}
            </div>
          )
        )}

        {activeTab === "Education & Training" && (
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div><span className="text-slate-500 block">Highest Qualification</span><strong className="text-slate-900">{person.highestQualification}</strong></div>
              <div><span className="text-slate-500 block">Institution & Year</span><strong className="text-slate-900">{person.institution} ({person.passingYear})</strong></div>
              <div className="sm:col-span-2"><span className="text-slate-500 block">Additional Qualifications</span><strong className="text-slate-900">{person.additionalQualifications || "None"}</strong></div>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 mb-2">Assigned Training Programs ({personTrainings.length})</h4>
              {personTrainings.length === 0 ? (
                <p className="text-slate-500">No training programs assigned yet.</p>
              ) : (
                <div className="space-y-2">
                  {personTrainings.map((tr) => (
                    <div key={tr.id} className="p-3 rounded-lg border border-slate-200 flex items-center justify-between">
                      <span><strong>{tr.name}</strong> — {tr.location}</span>
                      <span className="text-[#1D4ED8] font-semibold">{tr.status}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === "Family Information" && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div><span className="text-slate-500 block">Spouse Name</span><strong className="text-slate-900">{person.spouseName || "N/A"}</strong></div>
            <div><span className="text-slate-500 block">Number of Children</span><strong className="text-slate-900">{person.childrenCount}</strong></div>
            <div><span className="text-slate-500 block">Emergency Family Contact</span><strong className="text-slate-900">{person.emergencyFamilyContact}</strong></div>
          </div>
        )}

        {activeTab === "Awards" && (
          personAwards.length === 0 ? (
            <p className="text-xs text-slate-500 flex items-center gap-2"><Shield className="w-4 h-4 text-slate-400" /> No awards recorded for this officer.</p>
          ) : (
            <div className="space-y-2.5 text-xs">
              {personAwards.map((aw) => (
                <div key={aw.id} className="p-3.5 rounded-lg border border-slate-200">
                  <p className="font-bold text-slate-900">{aw.title} ({aw.category})</p>
                  <p className="text-slate-500">{aw.awardDate} • Issued by {aw.issuingAuthority}</p>
                  <p className="text-slate-600 mt-1">{aw.description}</p>
                </div>
              ))}
            </div>
          )
        )}

        {activeTab === "Documents" && (
          personDocs.length === 0 ? (
            <p className="text-xs text-slate-500 flex items-center gap-2"><User className="w-4 h-4 text-slate-400" /> No documents attached to this profile.</p>
          ) : (
            <div className="space-y-2 text-xs">
              {personDocs.map((doc) => (
                <div key={doc.id} className="p-3 rounded-lg border border-slate-200 flex items-center justify-between">
                  <div>
                    <p className="font-bold text-slate-900">{doc.name}</p>
                    <p className="text-slate-500">{doc.type} • {doc.uploadDate}</p>
                  </div>
                  <span className="font-mono text-slate-600">{doc.fileType}</span>
                </div>
              ))}
            </div>
          )
        )}
      </div>
    </div>
  );
}