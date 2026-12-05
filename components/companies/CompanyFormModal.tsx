"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { createCompanyAction, updateCompanyAction } from "@/lib/actions/company-actions";
import { LocationPicker } from "@/components/enquiries/LocationPicker";
import { useLocations } from "@/hooks/useLocations";

import { buttonVariants } from "@/components/ui/Button";
export type CompanyFormValues = {
  id?: number;
  name: string;
  address: string | null;
  phone: string | null;
  email: string | null;
  prefix: string | null;
  export_office_no: string | null;
  customs_code?: string | null;
  import_office_no?: string | null;
  note?: string | null;
  origin_country?: string | null;
  default_sea_port?: string | null;
  default_airport?: string | null;
  default_land?: string | null;
};

const fieldClass =
  "h-10 w-full rounded-xl border border-border px-3 text-xs outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/20";
const labelClass = "text-xs font-semibold text-muted-foreground block mb-1";

/** Create a company (no `company`) or edit an existing one. */
export function CompanyFormModal({
  open,
  company,
  onClose,
  onCreated,
}: {
  open: boolean;
  company?: CompanyFormValues | null;
  onClose: () => void;
  /** Called after a new company is created, e.g. to open its document upload. */
  onCreated?: (orgId: number, name: string) => void;
}) {
  return (
    <Modal open={open} onClose={onClose}>
      {/* Mounted per open so the fields start from the company being edited. */}
      {open && <CompanyForm key={company?.id ?? "new"} company={company} onClose={onClose} onCreated={onCreated} />}
    </Modal>
  );
}

function CompanyForm({
  company,
  onClose,
  onCreated,
}: {
  company?: CompanyFormValues | null;
  onClose: () => void;
  onCreated?: (orgId: number, name: string) => void;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [name, setName] = useState(company?.name ?? "");
  const [address, setAddress] = useState(company?.address ?? "");
  const [phone, setPhone] = useState(company?.phone ?? "");
  const [email, setEmail] = useState(company?.email ?? "");
  const [prefix, setPrefix] = useState(company?.prefix ?? "");
  const [exportOfficeNo, setExportOfficeNo] = useState(company?.export_office_no ?? "");
  const [customsCode, setCustomsCode] = useState(company?.customs_code ?? "");
  const [importOfficeNo, setImportOfficeNo] = useState(company?.import_office_no ?? "");
  const [note, setNote] = useState(company?.note ?? "");
  const [originCountry, setOriginCountry] = useState(company?.origin_country ?? "");
  const [seaPort, setSeaPort] = useState(company?.default_sea_port ?? "");
  const [airport, setAirport] = useState(company?.default_airport ?? "");
  const [landPoint, setLandPoint] = useState(company?.default_land ?? "");
  const places = useLocations();
  const countries = [...new Set((places ?? []).map((l) => l.country))].sort();
  const [error, setError] = useState("");
  const isEdit = Boolean(company?.id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Company name is required.");
      return;
    }
    setError("");

    startTransition(async () => {
      const values = { name, address, phone, email, prefix, export_office_no: exportOfficeNo, customs_code: customsCode, import_office_no: importOfficeNo, note, origin_country: originCountry, default_sea_port: seaPort, default_airport: airport, default_land: landPoint };
      const res = isEdit ? await updateCompanyAction(company!.id!, values) : await createCompanyAction(values);
      if (!res.success) {
        setError(res.error ?? "Something went wrong.");
        return;
      }
      router.refresh();
      onClose();
      const orgId = "orgId" in res ? Number(res.orgId) : 0;
      if (!isEdit && orgId) onCreated?.(orgId, name.trim());
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" aria-labelledby="company-form-title">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <h3 id="company-form-title" className="text-base font-semibold text-primary">
            {isEdit ? `Edit ${company!.name}` : "New Company"}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className={buttonVariants({ variant: "ghost", size: "icon-sm" })}
          >
            <X size={16} />
          </button>
        </div>

        {error && (
          <div role="alert" className="p-2.5 rounded-lg bg-danger-soft border border-danger/30 text-xs font-medium text-danger-foreground">
            {error}
          </div>
        )}

        <div className="space-y-3">
          <div>
            <label htmlFor="company-name" className={labelClass}>
              Company Name
            </label>
            <input
              id="company-name"
              type="text"
              required
              autoFocus
              placeholder="e.g. Gulf Freight LLC"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={fieldClass}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="company-prefix" className={labelClass}>
                Prefix (Optional)
              </label>
              <input
                id="company-prefix"
                type="text"
                maxLength={6}
                placeholder="e.g. SPA"
                value={prefix}
                onChange={(e) => setPrefix(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ""))}
                aria-describedby="company-prefix-hint"
                className={`${fieldClass} font-mono uppercase`}
              />
              <p id="company-prefix-hint" className="mt-1 text-[11px] text-muted-foreground">
                {prefix ? `Enquiry IDs: ${prefix}-ENQ-00012` : "2–6 letters or digits, used in enquiry IDs."}
              </p>
            </div>
            <div>
              <label htmlFor="company-export-office" className={labelClass}>
                Export Office No. (Optional)
              </label>
              <input
                id="company-export-office"
                type="text"
                placeholder="Export office number"
                value={exportOfficeNo}
                onChange={(e) => setExportOfficeNo(e.target.value)}
                className={fieldClass}
              />
            </div>
            <div>
              <label htmlFor="company-import-office" className={labelClass}>
                Import Office No. (Optional)
              </label>
              <input
                id="company-import-office"
                type="text"
                placeholder="Import office number"
                value={importOfficeNo}
                onChange={(e) => setImportOfficeNo(e.target.value)}
                className={fieldClass}
              />
            </div>
            <div>
              <label htmlFor="company-customs-code" className={labelClass}>
                Customs Code (Optional)
              </label>
              <input
                id="company-customs-code"
                type="text"
                placeholder="Customs code"
                value={customsCode}
                onChange={(e) => setCustomsCode(e.target.value)}
                className={fieldClass}
              />
            </div>
          </div>

          <fieldset className="space-y-3 rounded-xl border border-border p-3">
            <legend className="px-1 text-xs font-semibold text-foreground">Home port defaults (Optional)</legend>
            <p className="text-[11px] text-muted-foreground">New enquiries fill To with these on import and From on export.</p>
            <div>
              <label htmlFor="company-origin-country" className={labelClass}>
                Origin Country
              </label>
              <select id="company-origin-country" value={originCountry} onChange={(e) => setOriginCountry(e.target.value)} className={fieldClass}>
                <option value="">Any country</option>
                {/* Keep a saved country that's no longer in the locations list. */}
                {originCountry && !countries.includes(originCountry) && <option value={originCountry}>{originCountry}</option>}
                {countries.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <LocationPicker id="company-default-sea" label="Sea port" mode="sea" strict inline country={originCountry || undefined} value={seaPort} onChange={setSeaPort} placeholder="e.g. Hamad Port" />
              <LocationPicker id="company-default-air" label="Airport" mode="air" strict inline country={originCountry || undefined} value={airport} onChange={setAirport} placeholder="e.g. HIA" />
              <LocationPicker id="company-default-land" label="Land point" mode="land" strict inline country={originCountry || undefined} value={landPoint} onChange={setLandPoint} placeholder="Road border / city" />
            </div>
          </fieldset>

          <div>
            <label htmlFor="company-address" className={labelClass}>
              Address (Optional)
            </label>
            <textarea
              id="company-address"
              rows={2}
              placeholder="Building, street, city"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full rounded-control border border-input bg-card px-3 text-sm text-foreground shadow-xs outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-muted-foreground/70 hover:border-border-strong focus:border-ring focus:ring-3 focus:ring-ring/15 disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-70 w-full py-2.5"
            />
          </div>

          <div>
            <label htmlFor="company-note" className={labelClass}>
              Note (Optional)
            </label>
            <textarea
              id="company-note"
              rows={2}
              maxLength={1000}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full rounded-control border border-input bg-card px-3 text-sm text-foreground shadow-xs outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-muted-foreground/70 hover:border-border-strong focus:border-ring focus:ring-3 focus:ring-ring/15 py-2.5"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="company-phone" className={labelClass}>
                Phone (Optional)
              </label>
              <input
                id="company-phone"
                type="tel"
                placeholder="e.g. +968 2400 0000"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={fieldClass}
              />
            </div>
            <div>
              <label htmlFor="company-email" className={labelClass}>
                Email (Optional)
              </label>
              <input
                id="company-email"
                type="email"
                placeholder="e.g. accounts@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={fieldClass}
              />
            </div>
          </div>

          {!isEdit && (
            <p className="p-3 bg-subtle rounded-xl border border-border text-[11px] text-muted-foreground font-medium">
              You can attach documents like the CR copy and export license right after creating the company.
            </p>
          )}
        </div>

        <div className="flex gap-2 justify-end pt-3 border-t border-border">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-border text-xs font-semibold text-foreground/70 hover:bg-subtle transition cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isPending}
            className={buttonVariants({ size: "sm" })}
          >
            {isPending ? "Saving..." : isEdit ? "Save Changes" : "Create Company"}
          </button>
        </div>
    </form>
  );
}
