"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Pencil, Plus, Search, Trash2, Users } from "lucide-react";
import { toast } from "sonner";
import { showNewPassword } from "@/lib/show-new-password";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Modal, ModalFooter, ModalHeader } from "@/components/ui/Modal";
import { Pagination } from "@/components/ui/Pagination";
import { setUserRoles } from "@/lib/actions/role-actions";
import { createUser, deleteUser, updateUser } from "@/lib/actions/user-actions";
import { isOwnerRole, MIN_PASSWORD_LENGTH, ROLES } from "@/lib/roles";
import { cn, formatDate } from "@/lib/utils";
import { LeaveButton, type LeaveBadge } from "@/components/users/LeaveButton";

export type UserRow = { id: number; name: string; email: string; phone: string | null; role_id: number; access_role_id: number | null; extra_role_ids: number[] };
/** A role the super admin can give (lib/access.ts). */
export type RoleOption = { id: number; name: string; base: number; builtin: boolean };

const EMPTY = { name: "", email: "", phone: "", role_id: 2, password: "", main: 0, extras: [] as number[] };
const roleName = (id: number) => ROLES.find((r) => r.id === id)?.name ?? `Role ${id}`;
const ROLE_TONE: Record<number, string> = {
  6: "bg-danger-soft text-danger-foreground",
  1: "bg-primary-soft text-primary-soft-foreground",
  2: "bg-info-soft text-info-foreground",
  3: "bg-success-soft text-success-foreground",
  4: "bg-warning-soft text-warning-foreground",
  5: "bg-muted text-foreground",
};

/** Users directory for the owner / super admin: add (any role they may manage), edit and delete. */
export function UsersClient({
  users,
  currentUserId,
  isSuper,
  roles = [],
  leaveBadges = {},
}: {
  users: UserRow[];
  currentUserId: number;
  isSuper: boolean;
  /** Super admin only: the roles they can give. */
  roles?: RoleOption[];
  /** Current / next leave per user id. */
  leaveBadges?: Record<number, LeaveBadge>;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [PAGE, setPAGE] = useState(20);
  const [editing, setEditing] = useState<UserRow | "new" | null>(null);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Owners manage staff; owner and super admin accounts are managed by the super admin.
  const creatable = ROLES.filter((r) => isSuper || !isOwnerRole(r.id));
  const canManage = (u: UserRow) => isSuper || !isOwnerRole(u.role_id);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return users.filter(
      (u) =>
        (roleFilter === "all" || String(u.role_id) === roleFilter) &&
        (!q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || (u.phone ?? "").includes(q)),
    );
  }, [users, query, roleFilter]);
  const lastPage = Math.max(1, Math.ceil(filtered.length / PAGE));
  const current = Math.min(page, lastPage);
  const rows = filtered.slice((current - 1) * PAGE, current * PAGE);

  function open(user: UserRow | "new") {
    setEditing(user);
    setError(null);
    setForm(user === "new" ? EMPTY : { name: user.name, email: user.email, phone: user.phone ?? "", role_id: user.role_id, password: "", main: user.access_role_id ?? 0, extras: user.extra_role_ids });
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const isNew = editing === "new";
      const res = isNew ? await createUser(form) : await updateUser((editing as UserRow).id, form);
      if (!res.success) throw new Error(res.error);
      const userId = isNew ? (res as { id?: number }).id : (editing as UserRow).id;
      let rolesError: string | null = null;
      if (givesRoles && userId) {
        const given = await setUserRoles(userId, mainId, form.extras).catch(() => ({ success: false as const, error: "Couldn't save the roles." }));
        // The user is saved by now; closing on a new one still has to show their password.
        if (!given.success) rolesError = given.error;
      }
      if (rolesError) toast.error(`${rolesError} Everything else was saved.`, { duration: 8000 });
      if (isNew) showNewPassword(roleName(form.role_id), (res as { password?: string }).password ?? form.password);
      else if (!rolesError) toast.success("User updated");
      setEditing(null);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't save the user");
    } finally {
      setSaving(false);
    }
  }

  async function remove(user: UserRow) {
    if (!confirm(`Delete ${user.name}? This can't be undone.`)) return;
    const res = await deleteUser(user.id);
    if (!res.success) return toast.error(res.error, { duration: 8000 });
    toast.success(`${user.name} deleted`);
    router.refresh();
  }

  const mainRoles = roles.filter((r) => r.base === form.role_id);
  const mainId = form.main || (mainRoles.find((r) => r.builtin)?.id ?? 0);
  const givesRoles = isSuper && mainRoles.length > 0;
  const customName = (id: number | null) => roles.find((r) => r.id === id)?.name;
  const selectedRole = ROLES.find((r) => r.id === form.role_id);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 rounded-card border border-border bg-card p-3 shadow-card sm:flex-row sm:items-center sm:p-4">
        <div className="relative flex-1">
          <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <Input
            aria-label="Search users"
            placeholder="Search name, email or phone"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            className="pl-9"
          />
        </div>
        <Select
          aria-label="Filter by role"
          value={roleFilter}
          onChange={(e) => {
            setRoleFilter(e.target.value);
            setPage(1);
          }}
          wrapperClassName="sm:w-44"
        >
          <option value="all">All roles</option>
          {ROLES.map((r) => (
            <option key={r.id} value={r.id}>
              {r.name}
            </option>
          ))}
        </Select>
        <Button onClick={() => open("new")}>
          <Plus /> Add user
        </Button>
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={Users} title={users.length ? "No users match" : "No users yet"} message={users.length ? "Try another search or role." : undefined} />
      ) : (
        <>
          <Pagination page={current} pageSize={PAGE} total={filtered.length} noun="users" onPage={setPage} onSize={(n) => { setPAGE(n); setPage(1); }} />
          <div className="overflow-x-auto rounded-card border border-border bg-card shadow-card">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead className="border-b border-border bg-subtle text-xs font-medium text-muted-foreground">
                <tr>
                  <th scope="col" className="px-4 py-2.5">Name</th>
                  <th scope="col" className="px-4 py-2.5">Role</th>
                  <th scope="col" className="px-4 py-2.5">Email</th>
                  <th scope="col" className="px-4 py-2.5">Phone</th>
                  <th scope="col" className="px-4 py-2.5">Leave (from – to)</th>
                  <th scope="col" className="px-4 py-2.5 text-right">Days</th>
                  <th scope="col" className="px-4 py-2.5">Replacement</th>
                  <th scope="col" className="px-4 py-2.5 text-right">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {rows.map((u) => {
                  const leave = leaveBadges[u.id];
                  return (
                  <tr key={u.id} className="hover:bg-muted/40">
                    <td className="px-4 py-3 font-medium text-foreground">
                      {u.name}
                      {u.id === currentUserId && <span className="ml-2 text-xs font-normal text-muted-foreground">(you)</span>}
                      {leave && (
                        <span
                          className={cn(
                            "ml-2 inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold",
                            leave.state === "active" ? "bg-warning-soft text-warning-foreground" : "bg-muted text-muted-foreground",
                          )}
                        >
                          {leave.state === "active" ? "On leave" : "Leave soon"}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <span className={cn("inline-flex rounded-full px-2 py-0.5 text-xs font-semibold", ROLE_TONE[u.role_id] ?? "bg-muted text-foreground")}>
                        {customName(u.access_role_id) ?? roleName(u.role_id)}
                      </span>
                      {isSuper && u.extra_role_ids.length > 0 && (
                        <span className="mt-1 block text-xs text-muted-foreground">+ {u.extra_role_ids.map(customName).filter(Boolean).join(", ")}</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-foreground">{u.email}</td>
                    <td className="px-4 py-3 text-muted-foreground">{u.phone ?? "—"}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-foreground">
                      {leave ? `${formatDate(leave.start)} – ${formatDate(leave.end)}` : <span className="text-muted-foreground">—</span>}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums text-foreground">{leave ? leave.days : <span className="text-muted-foreground">—</span>}</td>
                    <td className="px-4 py-3 text-foreground">{leave ? leave.coverName : <span className="text-muted-foreground">—</span>}</td>
                    <td className="px-4 py-2 text-right">
                      {(canManage(u) || u.id === currentUserId) && (
                        <div className="inline-flex items-center">
                          {(u.role_id === 2 || u.role_id === 3) && <LeaveButton userId={u.id} name={u.name} />}
                          <Button variant="ghost" size="icon-sm" onClick={() => open(u)} aria-label={`Edit ${u.name}`} title="Edit">
                            <Pencil />
                          </Button>
                          {canManage(u) && u.id !== currentUserId && (
                            <Button
                              variant="ghost"
                              size="icon-sm"
                              onClick={() => remove(u)}
                              aria-label={`Delete ${u.name}`}
                              title="Delete (only users with no clients, enquiries, orders or tasks)"
                              className="hover:bg-danger-soft hover:text-danger-foreground"
                            >
                              <Trash2 />
                            </Button>
                          )}
                        </div>
                      )}
                    </td>
                  </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <Pagination page={current} pageSize={PAGE} total={filtered.length} noun="users" onPage={setPage} onSize={(n) => { setPAGE(n); setPage(1); }} />
        </>
      )}

      <Modal open={editing !== null} onClose={() => setEditing(null)}>
        <form onSubmit={save} className="space-y-4">
          <ModalHeader title={editing === "new" ? "Add user" : "Edit user"} onClose={() => setEditing(null)} />
          {error && (
            <p role="alert" className="rounded-control bg-danger-soft px-3 py-2 text-sm font-medium text-danger-foreground">
              {error}
            </p>
          )}
          {editing === "new" ? (
            <div>
              <Select id="user-role" label="Role" value={form.role_id} onChange={(e) => setForm({ ...form, role_id: Number(e.target.value), main: 0, extras: [] })}>
                {creatable.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </Select>
              {selectedRole && <p className="mt-1 text-xs text-muted-foreground">{selectedRole.hint}</p>}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              Role: <span className="font-medium text-foreground">{roleName(form.role_id)}</span>
            </p>
          )}
          {givesRoles && (
            <>
              <Select id="user-main-role" label="Main role" value={mainId} onChange={(e) => setForm({ ...form, main: Number(e.target.value), extras: form.extras.filter((id) => id !== Number(e.target.value)) })}>
                {mainRoles.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </Select>
              <fieldset>
                <legend className="mb-1.5 text-sm font-medium text-foreground">Extra roles (optional)</legend>
                <div className="grid max-h-40 gap-1 overflow-y-auto rounded-control border border-input p-2 sm:grid-cols-2">
                  {roles.filter((r) => r.id !== mainId).map((r) => (
                    <label key={r.id} className="flex cursor-pointer items-center gap-2 rounded px-1.5 py-1 text-sm hover:bg-muted">
                      <input
                        type="checkbox"
                        checked={form.extras.includes(r.id)}
                        onChange={(e) => setForm({ ...form, extras: e.target.checked ? [...form.extras, r.id] : form.extras.filter((id) => id !== r.id) })}
                      />
                      {r.name}
                    </label>
                  ))}
                </div>
                <p className="mt-1 text-xs text-muted-foreground">Extra roles add permissions only. The companies, clients and screens stay those of the main role.</p>
              </fieldset>
            </>
          )}
          <Input label="Full name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <Input label="Email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <Input label="Phone (optional)" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <Input
            label={editing === "new" ? "Password (optional)" : "New password (optional)"}
            type="password"
            autoComplete="new-password"
            minLength={6}
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            hint={editing === "new" ? `At least ${MIN_PASSWORD_LENGTH} characters. Leave empty to generate a random one (shown after saving).` : "Leave empty to keep the current password."}
          />
          <ModalFooter>
            <Button type="button" variant="secondary" onClick={() => setEditing(null)}>
              Cancel
            </Button>
            <Button type="submit" loading={saving}>
              {editing === "new" ? "Add user" : "Save"}
            </Button>
          </ModalFooter>
        </form>
      </Modal>
    </div>
  );
}
