"use client";

import React from "react";
import { PersonnelForm } from "@/components/personnel/PersonnelForm";

export default function AddPersonnelPage() {
  return (
    <div className="space-y-6">
      <div className="bg-white p-5 rounded-xl border border-slate-200">
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Add New Personnel</h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Complete all required bio-data sections to register a police officer or staff member
        </p>
      </div>
      <PersonnelForm mode="create" />
    </div>
  );
}