import { test } from "node:test";
import assert from "node:assert/strict";
import { defaultPermissions, effectivePermissions, isAvailable, PERMISSIONS, type PermissionKey } from "../lib/permissions";

// Who could do what before permissions existed (bases: 1 owner, 2 manager, 3 salesman, 4 accountant, 5 operations).
const BEFORE: Record<PermissionKey, number[]> = {
  "clients.view": [1, 2, 3, 5],
  "clients.edit": [1, 2, 3],
  "clients.category": [1, 2],
  // Salesmen never had an Import button.
  "clients.import": [1, 2],
  "clients.reassign": [1, 2],
  "clients.documents": [1, 2, 3],
  "clients.credit": [1, 2, 3],
  "enquiries.view": [1, 2, 3, 4, 5],
  "enquiries.create": [1, 2, 3, 5],
  "enquiries.edit": [1, 2, 3],
  "enquiries.quote": [1, 2, 3, 5],
  "enquiries.send_agent": [1, 2, 3],
  "enquiries.send_client": [1, 2, 3],
  "orders.view": [1, 2, 3, 4],
  "orders.details": [1, 4],
  "orders.deliver": [1, 4],
  "orders.revision": [2, 3],
  "orders.cancel": [1, 2, 4],
  "orders.payments": [3, 4],
  "orders.reminder": [4],
  "rates.view": [2, 4, 5],
  "rates.edit": [2, 4],
  "rates.delete": [4],
  "agents.view": [1, 2, 4],
  "agents.edit": [1, 2],
  "agents.lock": [1, 2, 4],
  "tasks.assign": [1, 2],
  "targets.set": [2],
  "team.manage": [1, 2],
  "reports.view": [1, 2],
  "companies.manage": [1],
  "users.manage": [1],
  "locations.manage": [1],
  "templates.manage": [1],
};

test("the defaults give each built-in role exactly what it had before", () => {
  for (const { key } of PERMISSIONS) {
    for (const base of [1, 2, 3, 4, 5]) assert.equal(defaultPermissions(base).includes(key), BEFORE[key].includes(base), `${key} for base ${base}`);
  }
  assert.equal(PERMISSIONS.length, Object.keys(BEFORE).length);
});

test("every default is available to its base", () => {
  for (const base of [1, 2, 3, 4, 5]) for (const key of defaultPermissions(base)) assert.ok(isAvailable(key, base), `${key} for base ${base}`);
});

test("super admin always has everything, whatever is stored", () => {
  assert.equal(effectivePermissions(6, []).length, PERMISSIONS.length);
});

test("roles add up, but only where the user's base has a screen", () => {
  assert.deepEqual(effectivePermissions(4, ["agents.view", "agents.edit", "agents.edit"]), ["agents.view", "agents.edit"]);
  assert.deepEqual(effectivePermissions(3, ["reports.view", "users.manage", "clients.view"]), ["clients.view"]);
});

test("unknown keys and removed users (role 0) give nothing", () => {
  assert.deepEqual(effectivePermissions(2, ["nope.nope"]), []);
  assert.deepEqual(effectivePermissions(0, ["clients.view"]), []);
  assert.deepEqual(defaultPermissions(0), []);
});
