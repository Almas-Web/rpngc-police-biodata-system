"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  User,
  Phone,
  Briefcase,
  GraduationCap,
  Users,
  FileText,
  Upload,
  Save,
  RotateCcw,
  X,
} from "lucide-react";
import { Personnel } from "@/types";
import { useApp } from "@/context/AppContext";
import { toast } from "sonner";

const personnelSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  fatherName: z.string().min(2, "Father's name is required"),
  motherName: z.string().min(2, "Mother's name is required"),
  dob: z.string().min(1, "Date of birth is required"),
  gender: z.enum(["Male", "Female", "Other"]),
  bloodGroup: z.string().min(1, "Blood group is required"),
  maritalStatus: z.enum(["Single", "Married", "Divorced", "Widowed"]),
  nationality: z.string().min(2, "Nationality is required"),
  nationalId: z.string().min(3, "National ID is required"),
  photoUrl: z.string().optional(),

  phone: z.string().min(6, "Phone number is required"),
  email: z.string().email("Valid email address required"),
  presentAddress: z.string().min(4, "Present address is required"),
  permanentAddress: z.string().min(4, "Permanent address is required"),
  emergencyContact: z.string().min(4, "Emergency contact is required"),
  emergencyRelationship: z.string().min(2, "Relationship is required"),

  policeId: z.string().min(2, "Police ID / Service Number is required"),
  rank: z.string().min(1, "Rank is required"),
  department: z.string().min(1, "Department is required"),
  unit: z.string().min(1, "Unit is required"),
  currentPosting: z.string().min(2, "Current posting is required"),
  joiningDate: z.string().min(1, "Joining date is required"),
  employmentType: z.enum(["Permanent", "Contract", "Probation", "Reserve"]),
  status: z.enum(["Active", "On Leave", "Suspended", "Inactive", "Retired"]),
  reportingOfficer: z.string().min(2, "Reporting officer is required"),

  highestQualification: z.string().min(2, "Highest qualification is required"),
  institution: z.string().min(2, "Institution is required"),
  passingYear: z.string().min(4, "Passing year is required"),
  additionalQualifications: z.string().optional(),

  spouseName: z.string().optional(),
  childrenCount: z.coerce.number().min(0).default(0),
  emergencyFamilyContact: z.string().min(4, "Emergency family contact is required"),

  remarks: z.string().optional(),
  notes: z.string().optional(),
});

type PersonnelFormValues = z.infer<typeof personnelSchema>;

interface PersonnelFormProps {
  initialData?: Personnel;
  mode?: "create" | "edit";
}

const sectionCardClass = "bg-white rounded-xl border border-slate-200 p-5 sm:p-6 shadow-2xs";
const inputClass =
  "w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 focus:border-[#1D4ED8] transition-colors";
const labelClass = "block text-xs font-semibold text-slate-700 mb-1.5";
const errClass = "text-[11px] font-medium text-[#DC2626] mt-1";

export function PersonnelForm({ initialData, mode = "create" }: PersonnelFormProps) {
  const router = useRouter();
  const { addPersonnel, updatePersonnel, departments, ranks } = useApp();
  const [photoPreview, setPhotoPreview] = useState<string>(initialData?.photoUrl || "");

  const defaultValues: PersonnelFormValues = {
    fullName: initialData?.fullName ?? "",
    fatherName: initialData?.fatherName ?? "",
    motherName: initialData?.motherName ?? "",
    dob: initialData?.dob ?? "",
    gender: initialData?.gender ?? "Male",
    bloodGroup: initialData?.bloodGroup ?? "O+",
    maritalStatus: initialData?.maritalStatus ?? "Single",
    nationality: initialData?.nationality ?? "Papua New Guinean",
    nationalId: initialData?.nationalId ?? "",
    photoUrl: initialData?.photoUrl ?? "",

    phone: initialData?.phone ?? "",
    email: initialData?.email ?? "",
    presentAddress: initialData?.presentAddress ?? "",
    permanentAddress: initialData?.permanentAddress ?? "",
    emergencyContact: initialData?.emergencyContact ?? "",
    emergencyRelationship: initialData?.emergencyRelationship ?? "",

    policeId: initialData?.policeId ?? "",
    rank: initialData?.rank ?? "",
    department: initialData?.department ?? "",
    unit: initialData?.unit ?? "",
    currentPosting: initialData?.currentPosting ?? "",
    joiningDate: initialData?.joiningDate ?? "",
    employmentType: initialData?.employmentType ?? "Permanent",
    status: initialData?.status ?? "Active",
    reportingOfficer: initialData?.reportingOfficer ?? "",

    highestQualification: initialData?.highestQualification ?? "",
    institution: initialData?.institution ?? "",
    passingYear: initialData?.passingYear ?? "",
    additionalQualifications: initialData?.additionalQualifications ?? "",

    spouseName: initialData?.spouseName ?? "",
    childrenCount: initialData?.childrenCount ?? 0,
    emergencyFamilyContact: initialData?.emergencyFamilyContact ?? "",

    remarks: initialData?.remarks ?? "",
    notes: initialData?.notes ?? "",
  };

  const {
    register,
    handleSubmit,
    reset,
    getValues,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<PersonnelFormValues>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(personnelSchema) as any,
    defaultValues,
  });

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      toast.error("Image size must be under 2MB");
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = String(reader.result || "");
      setPhotoPreview(result);
      setValue("photoUrl", result);
    };
    reader.readAsDataURL(file);
  };

  const onSubmit = (data: PersonnelFormValues) => {
    const payload = {
      ...data,
      photoUrl: photoPreview || data.photoUrl || "",
      additionalQualifications: data.additionalQualifications || "",
      spouseName: data.spouseName || "",
      remarks: data.remarks || "",
      notes: data.notes || "",
    };

    if (mode === "edit" && initialData) {
      updatePersonnel(initialData.id, payload);
      toast.success(`Updated record for ${data.fullName}`);
      router.push(`/personnel/${initialData.id}`);
    } else {
      addPersonnel(payload);
      toast.success(`Saved personnel record for ${data.fullName}`);
      router.push("/personnel");
    }
  };

  const handleSaveDraft = () => {
    const draftValues = getValues();
    if (!draftValues.fullName.trim() || !draftValues.policeId.trim()) {
      toast.error("Enter at least Full Name and Police ID to save a draft.");
      return;
    }
    addPersonnel({
      ...draftValues,
      gender: draftValues.gender || "Male",
      bloodGroup: draftValues.bloodGroup || "O+",
      maritalStatus: draftValues.maritalStatus || "Single",
      nationality: draftValues.nationality || "Papua New Guinean",
      nationalId: draftValues.nationalId || "DRAFT-NID",
      dob: draftValues.dob || "1995-01-01",
      phone: draftValues.phone || "N/A",
      email: draftValues.email || "draft@rpngc.gov.pg",
      presentAddress: draftValues.presentAddress || "Pending",
      permanentAddress: draftValues.permanentAddress || "Pending",
      emergencyContact: draftValues.emergencyContact || "Pending",
      emergencyRelationship: draftValues.emergencyRelationship || "Pending",
      rank: draftValues.rank || "Unassigned",
      department: draftValues.department || "Unassigned",
      unit: draftValues.unit || "Unassigned",
      currentPosting: draftValues.currentPosting || "Pending",
      joiningDate: draftValues.joiningDate || new Date().toISOString().slice(0, 10),
      employmentType: draftValues.employmentType || "Permanent",
      status: "Inactive",
      reportingOfficer: draftValues.reportingOfficer || "Pending",
      highestQualification: draftValues.highestQualification || "Pending",
      institution: draftValues.institution || "Pending",
      passingYear: draftValues.passingYear || "2026",
      additionalQualifications: draftValues.additionalQualifications || "",
      spouseName: draftValues.spouseName || "",
      childrenCount: Number(draftValues.childrenCount || 0),
      emergencyFamilyContact: draftValues.emergencyFamilyContact || "Pending",
      photoUrl: photoPreview || "",
      remarks: "Saved as draft",
      notes: draftValues.notes || "",
    });
    toast.success("Saved as draft record");
    router.push("/personnel");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Section A: Personal Information */}
      <div className={sectionCardClass}>
        <div className="flex items-center gap-2.5 pb-4 mb-5 border-b border-slate-100">
          <div className="p-2 rounded-lg bg-blue-50 text-[#1D4ED8]">
            <User className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900">Section A: Personal Information</h2>
            <p className="text-xs text-slate-500">Identity details, civil status, and profile photograph</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 mb-6 p-4 rounded-xl bg-slate-50 border border-slate-200/80">
          <div className="w-20 h-20 rounded-xl bg-white border border-slate-300 flex items-center justify-center overflow-hidden shrink-0">
            {photoPreview ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={photoPreview} alt="Preview" className="w-full h-full object-cover" />
            ) : (
              <User className="w-8 h-8 text-slate-400" />
            )}
          </div>
          <div className="space-y-1.5">
            <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer transition-colors">
              <Upload className="w-3.5 h-3.5 text-[#1D4ED8]" />
              Upload Profile Photo
              <input type="file" accept="image/*" onChange={handlePhotoChange} className="hidden" />
            </label>
            <p className="text-[11px] text-slate-500">JPG, PNG or WEBP up to 2MB. Stored locally in browser session.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className={labelClass}>Full Name *</label>
            <input {...register("fullName")} placeholder="Enter full name" className={inputClass} />
            {errors.fullName && <p className={errClass}>{errors.fullName.message}</p>}
          </div>
          <div>
            <label className={labelClass}>Father's Name *</label>
            <input {...register("fatherName")} placeholder="Enter father's name" className={inputClass} />
            {errors.fatherName && <p className={errClass}>{errors.fatherName.message}</p>}
          </div>
          <div>
            <label className={labelClass}>Mother's Name *</label>
            <input {...register("motherName")} placeholder="Enter mother's name" className={inputClass} />
            {errors.motherName && <p className={errClass}>{errors.motherName.message}</p>}
          </div>
          <div>
            <label className={labelClass}>Date of Birth *</label>
            <input type="date" {...register("dob")} className={inputClass} />
            {errors.dob && <p className={errClass}>{errors.dob.message}</p>}
          </div>
          <div>
            <label className={labelClass}>Gender *</label>
            <select {...register("gender")} className={inputClass}>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <label className={labelClass}>Blood Group *</label>
            <select {...register("bloodGroup")} className={inputClass}>
              <option value="A+">A+</option>
              <option value="A-">A-</option>
              <option value="B+">B+</option>
              <option value="B-">B-</option>
              <option value="O+">O+</option>
              <option value="O-">O-</option>
              <option value="AB+">AB+</option>
              <option value="AB-">AB-</option>
            </select>
          </div>
          <div>
            <label className={labelClass}>Marital Status *</label>
            <select {...register("maritalStatus")} className={inputClass}>
              <option value="Single">Single</option>
              <option value="Married">Married</option>
              <option value="Divorced">Divorced</option>
              <option value="Widowed">Widowed</option>
            </select>
          </div>
          <div>
            <label className={labelClass}>Nationality *</label>
            <input {...register("nationality")} placeholder="e.g. Papua New Guinean" className={inputClass} />
            {errors.nationality && <p className={errClass}>{errors.nationality.message}</p>}
          </div>
          <div>
            <label className={labelClass}>National Identification Number *</label>
            <input {...register("nationalId")} placeholder="Enter National ID" className={inputClass} />
            {errors.nationalId && <p className={errClass}>{errors.nationalId.message}</p>}
          </div>
        </div>
      </div>

      {/* Section B: Contact Information */}
      <div className={sectionCardClass}>
        <div className="flex items-center gap-2.5 pb-4 mb-5 border-b border-slate-100">
          <div className="p-2 rounded-lg bg-emerald-50 text-[#059669]">
            <Phone className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900">Section B: Contact Information</h2>
            <p className="text-xs text-slate-500">Telephone, official email, residential addresses & emergency point of contact</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className={labelClass}>Phone Number *</label>
            <input {...register("phone")} placeholder="+675 ..." className={inputClass} />
            {errors.phone && <p className={errClass}>{errors.phone.message}</p>}
          </div>
          <div>
            <label className={labelClass}>Email Address *</label>
            <input type="email" {...register("email")} placeholder="name@example.com" className={inputClass} />
            {errors.email && <p className={errClass}>{errors.email.message}</p>}
          </div>
          <div>
            <label className={labelClass}>Emergency Contact *</label>
            <input {...register("emergencyContact")} placeholder="Name & phone number" className={inputClass} />
            {errors.emergencyContact && <p className={errClass}>{errors.emergencyContact.message}</p>}
          </div>
          <div>
            <label className={labelClass}>Emergency Contact Relationship *</label>
            <input {...register("emergencyRelationship")} placeholder="e.g. Spouse, Parent, Sibling" className={inputClass} />
            {errors.emergencyRelationship && <p className={errClass}>{errors.emergencyRelationship.message}</p>}
          </div>
          <div className="sm:col-span-2 lg:col-span-1">
            <label className={labelClass}>Present Address *</label>
            <input {...register("presentAddress")} placeholder="Current residential address" className={inputClass} />
            {errors.presentAddress && <p className={errClass}>{errors.presentAddress.message}</p>}
          </div>
          <div className="sm:col-span-2 lg:col-span-1">
            <label className={labelClass}>Permanent Address *</label>
            <input {...register("permanentAddress")} placeholder="Home province / village / address" className={inputClass} />
            {errors.permanentAddress && <p className={errClass}>{errors.permanentAddress.message}</p>}
          </div>
        </div>
      </div>

      {/* Section C: Professional Information */}
      <div className={sectionCardClass}>
        <div className="flex items-center gap-2.5 pb-4 mb-5 border-b border-slate-100">
          <div className="p-2 rounded-lg bg-indigo-50 text-[#172554]">
            <Briefcase className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900">Section C: Professional & Service Information</h2>
            <p className="text-xs text-slate-500">Service number, rank, command division, unit, posting & employment status</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className={labelClass}>Police ID / Service Number *</label>
            <input {...register("policeId")} placeholder="e.g. RPNGC-2001" className={inputClass} />
            {errors.policeId && <p className={errClass}>{errors.policeId.message}</p>}
          </div>
          <div>
            <label className={labelClass}>Rank *</label>
            {ranks.length > 0 ? (
              <select {...register("rank")} className={inputClass}>
                <option value="">Select Rank</option>
                {ranks.map((r) => (
                  <option key={r.id} value={r.name}>
                    {r.name} ({r.code})
                  </option>
                ))}
              </select>
            ) : (
              <input {...register("rank")} placeholder="Enter rank title" className={inputClass} />
            )}
            {errors.rank && <p className={errClass}>{errors.rank.message}</p>}
          </div>
          <div>
            <label className={labelClass}>Department *</label>
            {departments.length > 0 ? (
              <select {...register("department")} className={inputClass}>
                <option value="">Select Department</option>
                {departments.map((d) => (
                  <option key={d.id} value={d.name}>
                    {d.name}
                  </option>
                ))}
              </select>
            ) : (
              <input {...register("department")} placeholder="Enter department" className={inputClass} />
            )}
            {errors.department && <p className={errClass}>{errors.department.message}</p>}
          </div>
          <div>
            <label className={labelClass}>Unit *</label>
            <input {...register("unit")} placeholder="Enter unit or squad" className={inputClass} />
            {errors.unit && <p className={errClass}>{errors.unit.message}</p>}
          </div>
          <div>
            <label className={labelClass}>Current Posting *</label>
            <input {...register("currentPosting")} placeholder="Station / HQ / Command location" className={inputClass} />
            {errors.currentPosting && <p className={errClass}>{errors.currentPosting.message}</p>}
          </div>
          <div>
            <label className={labelClass}>Date of Joining *</label>
            <input type="date" {...register("joiningDate")} className={inputClass} />
            {errors.joiningDate && <p className={errClass}>{errors.joiningDate.message}</p>}
          </div>
          <div>
            <label className={labelClass}>Employment Type *</label>
            <select {...register("employmentType")} className={inputClass}>
              <option value="Permanent">Permanent</option>
              <option value="Contract">Contract</option>
              <option value="Probation">Probation</option>
              <option value="Reserve">Reserve</option>
            </select>
          </div>
          <div>
            <label className={labelClass}>Employment Status *</label>
            <select {...register("status")} className={inputClass}>
              <option value="Active">Active</option>
              <option value="On Leave">On Leave</option>
              <option value="Suspended">Suspended</option>
              <option value="Inactive">Inactive</option>
              <option value="Retired">Retired</option>
            </select>
          </div>
          <div>
            <label className={labelClass}>Reporting Officer *</label>
            <input {...register("reportingOfficer")} placeholder="Supervisor / Commander name" className={inputClass} />
            {errors.reportingOfficer && <p className={errClass}>{errors.reportingOfficer.message}</p>}
          </div>
        </div>
      </div>

      {/* Section D & E: Education + Family Information */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className={sectionCardClass}>
          <div className="flex items-center gap-2.5 pb-4 mb-5 border-b border-slate-100">
            <div className="p-2 rounded-lg bg-amber-50 text-[#D97706]">
              <GraduationCap className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900">Section D: Education</h2>
              <p className="text-xs text-slate-500">Academic credentials & specialized training</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className={labelClass}>Highest Qualification *</label>
              <input {...register("highestQualification")} placeholder="e.g. Bachelor of Laws, Diploma" className={inputClass} />
              {errors.highestQualification && <p className={errClass}>{errors.highestQualification.message}</p>}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Institution *</label>
                <input {...register("institution")} placeholder="University / College" className={inputClass} />
                {errors.institution && <p className={errClass}>{errors.institution.message}</p>}
              </div>
              <div>
                <label className={labelClass}>Passing Year *</label>
                <input {...register("passingYear")} placeholder="e.g. 2018" className={inputClass} />
                {errors.passingYear && <p className={errClass}>{errors.passingYear.message}</p>}
              </div>
            </div>
            <div>
              <label className={labelClass}>Additional Qualifications</label>
              <input {...register("additionalQualifications")} placeholder="Certificates, courses, licenses" className={inputClass} />
            </div>
          </div>
        </div>

        <div className={sectionCardClass}>
          <div className="flex items-center gap-2.5 pb-4 mb-5 border-b border-slate-100">
            <div className="p-2 rounded-lg bg-purple-50 text-purple-700">
              <Users className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900">Section E: Family Information</h2>
              <p className="text-xs text-slate-500">Spouse, dependents & family emergency contact</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className={labelClass}>Spouse Name</label>
              <input {...register("spouseName")} placeholder="Optional" className={inputClass} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Number of Children</label>
                <input type="number" min={0} {...register("childrenCount")} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Emergency Family Contact *</label>
                <input {...register("emergencyFamilyContact")} placeholder="Phone / contact details" className={inputClass} />
                {errors.emergencyFamilyContact && <p className={errClass}>{errors.emergencyFamilyContact.message}</p>}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section F: Additional Information & Action Buttons */}
      <div className={sectionCardClass}>
        <div className="flex items-center gap-2.5 pb-4 mb-5 border-b border-slate-100">
          <div className="p-2 rounded-lg bg-slate-100 text-slate-700">
            <FileText className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900">Section F: Additional Information</h2>
            <p className="text-xs text-slate-500">Administrative remarks and internal notes</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label className={labelClass}>Remarks</label>
            <textarea rows={3} {...register("remarks")} placeholder="Official remarks..." className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Notes</label>
            <textarea rows={3} {...register("notes")} placeholder="Additional internal notes..." className={inputClass} />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-slate-100">
          <button
            type="button"
            onClick={() => router.back()}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <X className="w-3.5 h-3.5" />
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              reset(defaultValues);
              setPhotoPreview(initialData?.photoUrl || "");
              toast.info("Form reset");
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
          {mode === "create" && (
            <button
              type="button"
              onClick={handleSaveDraft}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-800"
            >
              <Save className="w-3.5 h-3.5" />
              Save as Draft
            </button>
          )}
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#1D4ED8] hover:bg-blue-800 text-xs font-semibold text-white shadow-sm disabled:opacity-60"
          >
            <Save className="w-3.5 h-3.5" />
            {mode === "edit" ? "Update Personnel" : "Save Personnel"}
          </button>
        </div>
      </div>
    </form>
  );
}