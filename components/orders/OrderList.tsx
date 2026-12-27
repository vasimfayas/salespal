"use client";

import { useCan } from "@/components/access/PermissionsProvider";
import { Fragment, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ChevronDown, ExternalLink, Loader2, Plus, Search, Wallet, X } from "lucide-react";
import { Pagination } from "@/components/ui/Pagination";
import { useDebouncedParam, useUrlFilters } from "@/hooks/useUrlFilters";
import type { OrdersPage } from "@/lib/orders-list";
import { OrderStatusBadge } from "@/components/orders/OrderStatusBadge";
import { Avatar } from "@/components/ui/avatar";
import { OrderActions, type OrderRole } from "@/components/orders/OrderActions";
import { Modal } from "@/components/ui/Modal";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { Input } from "@/components/ui/Input";
import { Toast } from "@/components/ui/Toast";
import { cn, formatAmount, formatDate, titleCase } from "@/lib/utils";
import { orderPaymentMethods, orderStatusLabels, orderStatuses, type OrderListItem } from "@/types/order";
import { enquiryRef } from "@/types/enquiry";
import { enquiryHref } from "@/lib/record-links";

import { buttonVariants } from "@/components/ui/Button";
interface OrderListProps {
  /** One server-filtered page of orders plus totals over all matches. */
  data: OrdersPage;
  role: OrderRole;
  detailBasePath?: string;
}

const orderNo = (id: number) => `#${String(id).padStart(5, "0")}`;
const today = () => new Date().toISOString().slice(0, 10);

function PaidBar({ order }: { order: OrderListItem }) {
  const pct = order.amount > 0 ? Math.min(100, (order.paid_amount / order.amount) * 100) : 100;
  return (
    <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-muted" aria-hidden>
      <div className={cn("h-full rounded-full", pct >= 100 ? "bg-success" : "bg-warning")} style={{ width: `${pct}%` }} />
    </div>
  );
}

/** Advance + payments recorded on an order, and the balance still due. */
function OrderPayments({ order }: { order: OrderListItem }) {
  return (
    <ul className="divide-y divide-border rounded-card border border-border bg-card text-xs">
      <li className="flex items-center justify-between px-3 py-2">
        <span className="text-foreground/70">Advance (at order)</span>
        <span className="font-semibold tabular-nums text-foreground">{formatAmount(order.advance_amount)}</span>
      </li>
      {order.payments.map((p) => (
        <li key={p.id} className="flex items-center justify-between gap-3 px-3 py-2">
          <span className="text-foreground/70">
            {formatDate(p.paid_on)} · {titleCase(p.method)}
            {p.reference ? ` · ${p.reference}` : ""}
            <span className="block text-[10px] text-muted-foreground/80">recorded by {p.recorded_by}</span>
          </span>
          <span className="font-semibold tabular-nums text-success-foreground">{formatAmount(p.amount)}</span>
        </li>
      ))}
      <li className="flex items-center justify-between bg-subtle px-3 py-2 font-semibold">
        <span className="text-foreground/85">Balance due</span>
        <span className={cn("tabular-nums", order.balance > 0 ? "text-warning-foreground" : "text-success-foreground")}>{formatAmount(order.balance)}</span>
      </li>
    </ul>
  );
}

/** Server-paginated orders table. Status / payment tabs, search and page are URL params. */
export function OrderList({ data, role, detailBasePath }: OrderListProps) {
  const router = useRouter();
  const { get, set, isPending: isNavigating } = useUrlFilters();
  const statusFilter = (get("status") || "all") as "all" | (typeof orderStatuses)[number];
  const paymentFilter = (get("pay") || "all") as "all" | "due" | "paid";
  const [search, setSearch] = useDebouncedParam("q", set, get("q"));
  // ?open=<id> (link from an enquiry or client page) starts with that order expanded.
  const [expandedId, setExpandedId] = useState<number | null>(() => Number(get("open")) || null);
  const [toast, setToast] = useState<string | undefined>();
  // Phones / tablets: a card per order; tapping one opens its details and actions in a slide-over.
  const [sheetId, setSheetId] = useState<number | null>(null);

  // Accountants, and salesmen on orders converted from their own enquiries (the server re-checks ownership).
  // The owner's pages live under /dashboard/admin.
  const pageRole = role === "owner" ? "admin" : role;
  const canPay = useCan("orders.payments");
  const canRecordPayment = (order: OrderListItem) => canPay && (role !== "salesman" || !!order.enquiry_id);
  const filteredOrders = data.rows as OrderListItem[];
  const sheetOrder = filteredOrders.find((o) => o.id === sheetId) ?? null;
  const totals = data.totals;

  function flash(message: string) {
    setToast(message);
    setTimeout(() => setToast(undefined), 3000);
  }

  /* ── Record payment ── */
  const [paymentFor, setPaymentFor] = useState<OrderListItem | null>(null);
  const [payment, setPayment] = useState({ amount: "", paid_on: today(), method: "bank_transfer", reference: "", notes: "" });
  const [savingPayment, setSavingPayment] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);

  function openPayment(order: OrderListItem) {
    setPaymentError(null);
    setPayment({ amount: order.balance > 0 ? String(order.balance) : "", paid_on: today(), method: "bank_transfer", reference: "", notes: "" });
    setPaymentFor(order);
  }

  async function submitPayment(e: React.FormEvent) {
    e.preventDefault();
    if (!paymentFor) return;
    setSavingPayment(true);
    setPaymentError(null);
    try {
      const res = await fetch(`/api/orders/${paymentFor.id}/payments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payment, amount: Number(payment.amount) }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Failed to record payment");
      setPaymentFor(null);
      flash(`Payment of ${formatAmount(Number(payment.amount))} recorded${data.completed ? " — paid in full, order completed" : ""}`);
      router.refresh();
    } catch (err) {
      setPaymentError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setSavingPayment(false);
    }
  }

  const colCount = 9;

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col gap-3 rounded-card border border-border/80 bg-card p-4 shadow-card">
        <div className="relative">
          <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground/80" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search order no, client, salesman, job no, enquiry ref, route..."
            aria-label="Search orders"
            className="w-full rounded-control border border-input bg-card px-3 text-sm text-foreground shadow-xs outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-muted-foreground/70 hover:border-border-strong focus:border-ring focus:ring-3 focus:ring-ring/15 disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-70 h-10 w-full pl-9 pr-3"
          />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {/* Phones: one row that scrolls sideways instead of wrapping */}
          <div className="-mx-4 w-[calc(100%+2rem)] overflow-x-auto px-4 sm:mx-0 sm:w-auto sm:px-0">
          <div className="flex w-max gap-1 rounded-xl bg-muted p-1" role="tablist" aria-label="Order status">
            {(["all", ...orderStatuses] as const).map((status) => (
              <button
                key={status}
                type="button"
                role="tab"
                aria-selected={statusFilter === status}
                onClick={() => set({ status })}
                className={cn(
                  "cursor-pointer whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition",
                  statusFilter === status ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground/85"
                )}
              >
                {status === "all" ? "All orders" : orderStatusLabels[status]}
              </button>
            ))}
          </div>
          </div>
          <div className="grid w-full grid-cols-3 gap-1 rounded-xl bg-muted p-1 sm:flex sm:w-auto" role="tablist" aria-label="Payment">
            {([
              ["all", "Any payment"],
              ["due", "Balance due"],
              ["paid", "Fully paid"],
            ] as const).map(([value, label]) => (
              <button
                key={value}
                type="button"
                role="tab"
                aria-selected={paymentFilter === value}
                onClick={() => set({ pay: value })}
                className={cn(
                  "cursor-pointer whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition",
                  paymentFilter === value ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground/85"
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Totals */}
      {/* Phones: one card, a row per figure (long amounts never clip); sm+: three tiles */}
      <div className="divide-y divide-border rounded-card border border-border bg-card shadow-card sm:grid sm:grid-cols-3 sm:gap-3 sm:divide-y-0 sm:border-0 sm:bg-transparent sm:shadow-none">
        {[
          { label: "Order value", value: totals.amount, tone: "text-foreground" },
          { label: "Collected", value: totals.paid, tone: "text-success-foreground" },
          { label: "Outstanding", value: totals.balance, tone: "text-warning-foreground" },
        ].map((t) => (
          <div key={t.label} className="flex items-baseline justify-between gap-3 px-4 py-3 sm:block sm:rounded-card sm:border sm:border-border sm:bg-card sm:shadow-card">
            <p className="text-xs font-semibold text-muted-foreground">{t.label}</p>
            <p className={cn("text-base font-semibold tabular-nums sm:mt-1 sm:text-lg", t.tone)}>{formatAmount(t.value)}</p>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className={cn("space-y-1 transition-opacity", isNavigating && "opacity-60")} aria-busy={isNavigating}>
      <Pagination page={data.page} pageSize={data.pageSize} total={data.total} pending={isNavigating} noun="orders" onPage={(p) => set({ page: p })} onSize={(n) => set({ size: n })} />
      <div className="hidden overflow-x-auto rounded-card border border-border bg-card shadow-card lg:block">
        <table className="w-full min-w-[1150px] text-left text-sm">
          <thead className="border-b border-border text-muted-foreground text-[13px]">
            <tr>
              <th className="w-8 px-3 py-3" />
              <th className="px-3 py-3">Order</th>
              <th className="px-3 py-3">Client</th>
              <th className="px-3 py-3">Salesman</th>
              <th className="px-3 py-3">Mode / Route</th>
              <th className="px-3 py-3 text-right">Amount</th>
              <th className="px-3 py-3 w-44">Paid / Balance</th>
              <th className="px-3 py-3">Status</th>
              <th className="px-3 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filteredOrders.length === 0 && (
              <tr>
                <td colSpan={colCount} className="px-4 py-12 text-center text-sm text-muted-foreground">
                  No orders found.
                </td>
              </tr>
            )}
            {filteredOrders.map((order) => {
              const expanded = expandedId === order.id;
              return (
                <Fragment key={order.id}>
                  <tr className={cn("align-top transition hover:bg-subtle/60", expanded && "bg-subtle/60")}>
                    <td className="px-3 py-3">
                      <button
                        type="button"
                        onClick={() => setExpandedId(expanded ? null : order.id)}
                        aria-expanded={expanded}
                        aria-label={`${expanded ? "Hide" : "Show"} details for order ${orderNo(order.id)}`}
                        className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-md text-muted-foreground/80 transition hover:bg-muted hover:text-foreground/85"
                      >
                        <ChevronDown size={14} className={cn("transition-transform", expanded && "rotate-180")} />
                      </button>
                    </td>
                    <td className="whitespace-nowrap px-3 py-3">
                      <span className="block font-semibold text-foreground">{orderNo(order.id)}</span>
                      <span className="block text-[11px] text-muted-foreground">
                        {order.invoice_date ? `Inv. ${formatDate(order.invoice_date)}` : formatDate(order.created_at)}
                      </span>
                      {order.due_date && order.balance > 0 && (order.status === "transit" || order.status === "delivered") && (
                        <span
                          className={cn(
                            "block text-[11px] font-semibold",
                            new Date(order.due_date) < new Date(new Date().toDateString()) ? "text-danger-foreground" : "text-muted-foreground"
                          )}
                        >
                          Due {formatDate(order.due_date)}
                        </span>
                      )}
                      <div className="mt-1 flex flex-wrap gap-1">
                        {order.job_no && (
                          <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] font-semibold text-foreground/85">Job {order.job_no}</span>
                        )}
                        {(order.enquiry_id ?? order.origin_enquiry_id) && (
                          <Link
                            href={enquiryHref(pageRole, (order.enquiry_id ?? order.origin_enquiry_id)!)}
                            title="Open enquiry"
                            className="rounded bg-warning-soft px-1.5 py-0.5 font-mono text-[10px] font-semibold text-warning-foreground transition hover:bg-warning-soft hover:underline"
                          >
                            {enquiryRef((order.enquiry_id ?? order.origin_enquiry_id)!, order.organization?.prefix)}
                          </Link>
                        )}
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <span className="flex items-center gap-2.5">
                        <Avatar name={order.client?.name} size="sm" className="bg-muted text-foreground/80 ring-0" />
                        <span className="font-semibold text-foreground">{order.client?.name ?? "—"}</span>
                      </span>
                    </td>
                    <td className="px-3 py-3 font-medium text-foreground/85">{order.createdBy?.name ?? "—"}</td>
                    <td className="px-3 py-3">
                      <span className="block text-xs font-semibold text-primary">
                        {titleCase(order.mode)} · {titleCase(order.payment_mode)}
                      </span>
                      <span className="flex items-center gap-1 text-foreground">
                        {order.from} <ArrowRight size={12} className="text-muted-foreground/80" /> {order.to}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-right font-semibold tabular-nums text-foreground">{formatAmount(order.amount)}</td>
                    <td className="px-3 py-3">
                      <div className="flex justify-between gap-2 text-xs tabular-nums">
                        <span className="font-semibold text-success-foreground">{formatAmount(order.paid_amount)}</span>
                        <span className={cn("font-semibold", order.balance > 0 ? "text-warning-foreground" : "text-muted-foreground/80")}>
                          {order.balance > 0 ? `${formatAmount(order.balance)} due` : "Paid"}
                        </span>
                      </div>
                      <PaidBar order={order} />
                    </td>
                    <td className="px-3 py-3">
                      <OrderStatusBadge status={order.status} />
                      {order.closed_reason && (
                        <span className="mt-1 block max-w-[180px] truncate text-[11px] text-muted-foreground" title={order.closed_reason}>
                          {order.closed_reason}
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex flex-col items-end gap-1.5">
                        <OrderActions order={order} onDone={flash} />
                        {canRecordPayment(order) && (order.status === "transit" || order.status === "delivered") && order.balance > 0 && (
                          <button
                            type="button"
                            onClick={() => openPayment(order)}
                            className={buttonVariants({ size: "sm" })}
                          >
                            <Plus size={11} />
                            Add payment
                          </button>
                        )}
                        {detailBasePath && (
                          <Link
                            href={`${detailBasePath}/${order.id}`}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-muted-foreground transition hover:text-foreground"
                          >
                            Open <ExternalLink size={11} />
                          </Link>
                        )}
                      </div>
                    </td>
                  </tr>

                  {expanded && (
                    <tr className="bg-subtle/60">
                      <td />
                      <td colSpan={colCount - 1} className="px-3 pb-4 pt-1">
                        <div className="grid gap-4 md:grid-cols-[1fr_1.4fr]">
                          <div className="space-y-1 text-xs">
                            <p className="font-semibold text-muted-foreground/80">Description</p>
                            <p className="text-foreground/85">{order.description || "—"}</p>
                          </div>
                          <div>
                            <p className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-muted-foreground/80">
                              <Wallet size={12} /> Payment collection
                            </p>
                            <OrderPayments order={order} />
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </Fragment>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Cards below lg: the essentials; everything else is in the slide-over */}
      {filteredOrders.length === 0 ? (
        <p className="rounded-card border border-dashed border-border bg-card px-4 py-12 text-center text-sm text-muted-foreground lg:hidden">No orders found.</p>
      ) : (
        <ul className="grid gap-2.5 sm:grid-cols-2 lg:hidden">
          {filteredOrders.map((order) => (
            <li key={order.id}>
              <button
                type="button"
                onClick={() => setSheetId(order.id)}
                className="w-full cursor-pointer rounded-card border border-border bg-card p-4 text-left shadow-card transition-colors active:bg-subtle"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[13px] font-semibold tabular-nums text-foreground">{orderNo(order.id)}</p>
                    <p className="truncate text-sm font-medium text-foreground">{order.client?.name ?? "—"}</p>
                  </div>
                  <OrderStatusBadge status={order.status} />
                </div>
                <p className="mt-2 flex min-w-0 items-center gap-1 text-sm text-muted-foreground">
                  <span className="text-[11px] font-semibold uppercase">{order.mode}</span>
                  <span aria-hidden>·</span>
                  <span className="truncate">{order.from}</span>
                  <ArrowRight size={12} className="shrink-0" aria-label="to" />
                  <span className="truncate">{order.to}</span>
                </p>
                <div className="mt-2 flex items-center justify-between gap-3 text-xs">
                  <span className="text-sm font-semibold tabular-nums text-foreground">{formatAmount(order.amount)}</span>
                  <span className={cn("font-medium", order.balance > 0 ? "text-warning-foreground" : "text-success-foreground")}>
                    {order.balance > 0 ? `${formatAmount(order.balance)} due` : "Paid"}
                  </span>
                </div>
              </button>
            </li>
          ))}
        </ul>
      )}

      <Pagination page={data.page} pageSize={data.pageSize} total={data.total} pending={isNavigating} noun="orders" onPage={(p) => set({ page: p })} onSize={(n) => set({ size: n })} />
      </div>

      {/* Add payment */}
      <Modal onClose={() => setPaymentFor(null)} open={!!paymentFor}>
        <form onSubmit={submitPayment} className="space-y-4">
          <div className="flex items-start justify-between border-b border-border pb-3">
            <div>
              <h3 className="text-base font-semibold text-foreground">Add payment · {paymentFor && orderNo(paymentFor.id)}</h3>
              <p className="text-xs text-muted-foreground">
                {paymentFor?.client?.name} · balance due {paymentFor && formatAmount(paymentFor.balance)}
              </p>
            </div>
            <button type="button" onClick={() => setPaymentFor(null)} aria-label="Close" className={buttonVariants({ variant: "ghost", size: "icon-sm" })}>
              <X size={16} />
            </button>
          </div>
          {paymentError && <p role="alert" className="rounded-md bg-danger-soft px-3 py-2 text-xs font-medium text-danger-foreground">{paymentError}</p>}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input label="Amount" type="number" min="0.01" step="0.01" max={paymentFor?.balance} required value={payment.amount} onChange={(e) => setPayment({ ...payment, amount: e.target.value })} />
            <Input label="Payment date" type="date" required value={payment.paid_on} onChange={(e) => setPayment({ ...payment, paid_on: e.target.value })} />
            <label htmlFor="pay-method" className="block text-sm font-medium text-foreground/85">
              <span className="mb-1 block">Method</span>
              <select
                id="pay-method"
                value={payment.method}
                onChange={(e) => setPayment({ ...payment, method: e.target.value })}
                className="w-full rounded-control border border-input bg-card px-3 text-sm text-foreground shadow-xs outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-muted-foreground/70 hover:border-border-strong focus:border-ring focus:ring-3 focus:ring-ring/15 disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-70 h-10 w-full cursor-pointer"
              >
                {orderPaymentMethods.map((m) => (
                  <option key={m} value={m}>{titleCase(m)}</option>
                ))}
              </select>
            </label>
            <Input label="Reference (optional)" value={payment.reference} onChange={(e) => setPayment({ ...payment, reference: e.target.value })} placeholder="Receipt / txn no" />
          </div>
          <Input label="Notes (optional)" value={payment.notes} onChange={(e) => setPayment({ ...payment, notes: e.target.value })} />
          <div className="flex justify-end gap-2 border-t border-border pt-3">
            <button type="button" onClick={() => setPaymentFor(null)} className="cursor-pointer rounded-lg border border-border px-4 py-2 text-xs font-semibold text-foreground/70 transition hover:bg-subtle">
              Cancel
            </button>
            <button type="submit" disabled={savingPayment} className={buttonVariants({ size: "sm" })}>
              {savingPayment && <Loader2 size={12} className="animate-spin" />}
              Record payment
            </button>
          </div>
        </form>
      </Modal>

      <Sheet open={!!sheetOrder} onOpenChange={(open) => !open && setSheetId(null)}>
        <SheetContent side="right" title={sheetOrder ? `Order ${orderNo(sheetOrder.id)}` : "Order"} hideTitle className="w-[440px]">
          {sheetOrder && (
            <>
              <div className="space-y-3 border-b border-border px-6 pb-5 pt-6 pr-14">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-sm font-semibold text-foreground">{orderNo(sheetOrder.id)}</span>
                  <OrderStatusBadge status={sheetOrder.status} />
                </div>
                <div>
                  <p className="text-lg font-semibold leading-snug text-foreground">{sheetOrder.client?.name ?? "—"}</p>
                  <p className="mt-1 flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
                    <span className="font-medium uppercase">{sheetOrder.mode}</span>
                    <span aria-hidden>·</span>
                    {sheetOrder.from} <ArrowRight size={13} aria-label="to" /> {sheetOrder.to}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <OrderActions order={sheetOrder} onDone={flash} />
                  {canRecordPayment(sheetOrder) && (sheetOrder.status === "transit" || sheetOrder.status === "delivered") && sheetOrder.balance > 0 && (
                    <button
                      type="button"
                      // The payment form is a modal outside the slide-over, so close the slide-over first.
                      onClick={() => {
                        setSheetId(null);
                        openPayment(sheetOrder);
                      }}
                      className={buttonVariants({ size: "sm" })}
                    >
                      <Plus size={11} /> Add payment
                    </button>
                  )}
                  {detailBasePath && (
                    <Link href={`${detailBasePath}/${sheetOrder.id}`} className={buttonVariants({ size: "sm", variant: "ghost" })}>
                      Open <ExternalLink size={11} />
                    </Link>
                  )}
                </div>
              </div>

              <div className="flex-1 space-y-6 overflow-y-auto px-6 py-5 text-sm">
                <section className="space-y-2">
                  <h3 className="text-xs font-semibold text-muted-foreground">Payment</h3>
                  <div className="flex items-baseline justify-between">
                    <span className="text-xl font-semibold tabular-nums text-foreground">{formatAmount(sheetOrder.amount)}</span>
                    <span className="text-xs text-muted-foreground">{titleCase(sheetOrder.payment_mode)}</span>
                  </div>
                  <PaidBar order={sheetOrder} />
                  <OrderPayments order={sheetOrder} />
                </section>

                <section className="space-y-2">
                  <h3 className="text-xs font-semibold text-muted-foreground">Details</h3>
                  <dl className="grid grid-cols-[8rem_minmax(0,1fr)] gap-x-3 gap-y-2">
                    <dt className="text-muted-foreground">Salesman</dt>
                    <dd className="text-foreground">{sheetOrder.createdBy?.name ?? "—"}</dd>
                    <dt className="text-muted-foreground">Job no</dt>
                    <dd className="font-mono text-foreground">{sheetOrder.job_no ?? "—"}</dd>
                    {(sheetOrder.enquiry_id ?? sheetOrder.origin_enquiry_id) && (
                      <>
                        <dt className="text-muted-foreground">Enquiry</dt>
                        <dd>
                          <Link href={enquiryHref(pageRole, (sheetOrder.enquiry_id ?? sheetOrder.origin_enquiry_id)!)} className="font-mono font-semibold hover:underline">
                            {enquiryRef((sheetOrder.enquiry_id ?? sheetOrder.origin_enquiry_id)!, sheetOrder.organization?.prefix)}
                          </Link>
                        </dd>
                      </>
                    )}
                    <dt className="text-muted-foreground">Ordered</dt>
                    <dd className="text-foreground">{formatDate(sheetOrder.created_at)}</dd>
                    <dt className="text-muted-foreground">Invoice date</dt>
                    <dd className="text-foreground">{sheetOrder.invoice_date ? formatDate(sheetOrder.invoice_date) : "—"}</dd>
                    <dt className="text-muted-foreground">Payment due</dt>
                    <dd className="text-foreground">{sheetOrder.due_date ? formatDate(sheetOrder.due_date) : "—"}</dd>
                  </dl>
                </section>

                {(sheetOrder.description || sheetOrder.closed_reason) && (
                  <section className="space-y-2">
                    <h3 className="text-xs font-semibold text-muted-foreground">Notes</h3>
                    {sheetOrder.closed_reason && (
                      <p className="rounded-control bg-warning-soft px-3 py-2 text-warning-foreground">{sheetOrder.closed_reason}</p>
                    )}
                    {sheetOrder.description && <p className="whitespace-pre-line text-foreground/85">{sheetOrder.description}</p>}
                  </section>
                )}
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>

      <Toast message={toast} />
    </div>
  );
}
