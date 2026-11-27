"use client";

import React from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { PersonnelForm } from "@/components/personnel/PersonnelForm";

export default function EditPersonnelPage() {
  const params = useParams<{ id: string }>();
  const { personnel } = useApp();
  const person = personnel.find((p) => p.id === params.id);

  if (!person) {
    return (
      <div className="bg-white p-10 rounded-xl border border-slate-200 text-center space-y-3">
        <h2 className="text-base font-bold text-slate-900">Record Not Found</h2>
        <Link href="/personnel" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8]">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Personnel
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 rounded-xl border border-slate-200">
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Edit Personnel: {person.fullName}</h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">Service ID: {person.policeId}</p>
      </div>
      <PersonnelForm initialData={person} mode="edit" />
    </div>
  );
}