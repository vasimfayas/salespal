"use client";

import { useOptimistic, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Modal, ModalFooter, ModalHeader } from "@/components/ui/Modal";
import { Select } from "@/components/ui/Select";
import type { AccessRoleRow } from "@/lib/access";
import { createRole, deleteRole, renameRole, setRolePermissions } from "@/lib/actions/role-actions";
import { isAvailable, PERMISSIONS, type PermissionKey } from "@/lib/permissions";
import { ROLES } from "@/lib/roles";
import { cn } from "@/lib/utils";

const MODULES = [...new Set(PERMISSIONS.map((p) => p.module))];
const baseName = (id: number) => ROLES.find((r) => r.id === id)?.name ?? "";

/** Roles on the left, the selected role's permissions on the right. */
export function RolesClient({ roles }: { roles: AccessRoleRow[] }) {
  const router = useRouter();
  const [selectedId, setSelectedId] = useState(roles[0]?.id);
  const role = roles.find((r) => r.id === selectedId) ?? roles[0];
  const [, startTransition] = useTransition();
  const [granted, applyChange] = useOptimistic(role.permissions, (now, change: { keys: PermissionKey[]; on: boolean }) =>
    change.on ? [...now, ...change.keys] : now.filter((k) => !change.keys.includes(k as PermissionKey)),
  );
  const [dialog, setDialog] = useState<"new" | "rename" | null>(null);
  const [form, setForm] = useState({ name: "", copyFromId: 0 });
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  function change(keys: PermissionKey[], on: boolean) {
    startTransition(async () => {
      applyChange({ keys, on });
      try {
        const res = await setRolePermissions(role.id, keys, on);
        if (!res.success) toast.error(res.error);
      } catch {
        toast.error("Couldn't save the change. Check your connection and try again.");
      }
    });
  }

  function open(kind: "new" | "rename") {
    setError(null);
    setForm({ name: kind === "rename" ? role.name : "", copyFromId: role.id });
    setDialog(kind);
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const res = dialog === "new" ? await createRole(form) : await renameRole(role.id, form.name);
      if (!res.success) return setError(res.error);
      if (dialog === "new" && res.id) setSelectedId(res.id);
      toast.success(dialog === "new" ? "Role created" : "Role renamed");
      setDialog(null);
      router.refresh();
    } catch {
      setError("Couldn't save the role. Try again.");
    } finally {
      setSaving(false);
    }
  }

  async function remove() {
    if (!confirm(`Delete the role ${role.name}? This can't be undone.`)) return;
    try {
      const res = await deleteRole(role.id);
      if (!res.success) return toast.error(res.error, { duration: 8000 });
      toast.success(`${role.name} deleted`);
      setSelectedId(roles[0].id);
      router.refresh();
    } catch {
      toast.error("Couldn't delete the role. Try again.");
    }
  }

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[260px_1fr]">
      <section aria-label="Roles" className="rounded-card border border-border bg-card p-3 shadow-card">
        <ul className="space-y-0.5">
          {roles.map((r) => (
            <li key={r.id}>
              <button
                type="button"
                onClick={() => setSelectedId(r.id)}
                aria-current={r.id === role.id ? "true" : undefined}
                className={cn("w-full cursor-pointer rounded-control px-3 py-2 text-left", r.id === role.id ? "bg-primary-soft text-primary-soft-foreground" : "text-foreground hover:bg-muted")}
              >
                <span className="flex items-center justify-between gap-2 text-sm font-medium">
                  <span className="truncate">{r.name}</span>
                  <span className="shrink-0 text-xs font-normal tabular-nums" aria-label={`${r.users} users`}>{r.users}</span>
                </span>
                <span className="block text-xs opacity-75">{r.builtin ? "Built-in" : `Works like ${baseName(r.base)}`}</span>
              </button>
            </li>
          ))}
        </ul>
        <Button size="sm" variant="secondary" className="mt-3 w-full" onClick={() => open("new")}>
          <Plus /> New role
        </Button>
      </section>

      <section aria-label={`Permissions of ${role.name}`} className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-card border border-border bg-card p-4 shadow-card">
          <div>
            <h2 className="text-base font-semibold text-foreground">{role.name}</h2>
            <p className="text-sm text-muted-foreground">
              {role.builtin ? `Everyone with the ${role.name} role and no other main role.` : `Sees the same data and screens as a ${baseName(role.base)}.`}
            </p>
          </div>
          {!role.builtin && (
            <div className="flex gap-1">
              <Button size="sm" variant="ghost" onClick={() => open("rename")}>
                <Pencil /> Rename
              </Button>
              <Button size="sm" variant="ghost" onClick={remove} className="text-danger-foreground hover:bg-danger-soft hover:text-danger-foreground">
                <Trash2 /> Delete
              </Button>
            </div>
          )}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {MODULES.map((module) => {
            const items = PERMISSIONS.filter((p) => p.module === module);
            const usable = items.filter((p) => isAvailable(p.key, role.base)).map((p) => p.key);
            const allOn = usable.length > 0 && usable.every((k) => granted.includes(k));
            return (
              <fieldset key={module} className="rounded-card border border-border bg-card p-4 shadow-card">
                <legend className="sr-only">{module}</legend>
                <div className="mb-2 flex h-8 items-center justify-between">
                  <h3 className="text-sm font-semibold text-foreground">{module}</h3>
                  {usable.length > 1 && (
                    <Button size="sm" variant="ghost" onClick={() => change(usable, !allOn)} aria-label={`${allOn ? "Clear" : "Tick"} all ${module} permissions`}>
                      {allOn ? "Clear all" : "Tick all"}
                    </Button>
                  )}
                </div>
                <ul>
                  {items.map((p) => {
                    const available = usable.includes(p.key);
                    return (
                      <li key={p.key}>
                        <label className={cn("flex items-center gap-2.5 rounded-control px-2 py-1.5 text-sm", available ? "cursor-pointer text-foreground hover:bg-muted" : "text-muted-foreground")}>
                          <input type="checkbox" className="size-4 accent-primary" checked={available && granted.includes(p.key)} disabled={!available} onChange={(e) => change([p.key], e.target.checked)} />
                          <span>{p.label}</span>
                          {!available && <span className="ml-auto text-xs">No screen for {baseName(role.base)}</span>}
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </fieldset>
            );
          })}
        </div>
      </section>

      <Modal open={dialog !== null} onClose={() => setDialog(null)}>
        <form onSubmit={save} className="space-y-4">
          <ModalHeader title={dialog === "new" ? "New role" : "Rename role"} onClose={() => setDialog(null)} />
          {error && (
            <p role="alert" className="rounded-control bg-danger-soft px-3 py-2 text-sm font-medium text-danger-foreground">
              {error}
            </p>
          )}
          <Input label="Role name" required maxLength={50} autoFocus value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Team Leader" />
          {dialog === "new" && (
            <div>
              <Select id="role-copy" label="Works like" value={form.copyFromId} onChange={(e) => setForm({ ...form, copyFromId: Number(e.target.value) })}>
                {roles.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </Select>
              <p className="mt-1 text-xs text-muted-foreground">It gets the same data, screens and ticks. You can change the ticks afterwards, but not what it works like.</p>
            </div>
          )}
          <ModalFooter>
            <Button type="button" variant="secondary" onClick={() => setDialog(null)}>
              Cancel
            </Button>
            <Button type="submit" loading={saving}>
              {dialog === "new" ? "Create role" : "Save"}
            </Button>
          </ModalFooter>
        </form>
      </Modal>
    </div>
  );
}
