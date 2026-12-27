"use client";

import { createContext, useContext } from "react";
import type { PermissionKey } from "@/lib/permissions";

const PermissionsContext = createContext<readonly PermissionKey[]>([]);

/** The signed-in user's permissions, read by the dashboard layout. Only hides buttons and links; the server checks every action. */
export function PermissionsProvider({ permissions, children }: { permissions: PermissionKey[]; children: React.ReactNode }) {
  return <PermissionsContext.Provider value={permissions}>{children}</PermissionsContext.Provider>;
}

export const usePermissions = () => useContext(PermissionsContext);
export const useCan = (key: PermissionKey) => useContext(PermissionsContext).includes(key);
