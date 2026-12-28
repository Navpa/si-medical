"use client";

import { useState } from "react";
import { Loader2, Lock, RotateCcw, Save, ShieldAlert } from "lucide-react";
import type { Permission, Role, RolePermissions } from "@/types";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { SectionCard } from "@/components/common/section-card";
import { ErrorState, PageSkeleton } from "@/components/common/state-views";
import { ConfirmDialog } from "@/components/dialogs/confirm-dialog";
import { DEFAULT_ROLE_PERMISSIONS, PERMISSION_GROUPS, ROLE_LABELS } from "@/lib/constants/permissions";
import { useRolePermissions, useSaveRolePermissions } from "./hooks";

const ROLES = Object.keys(ROLE_LABELS) as Role[];

export function RolePermissionsMatrix() {
  const { data, isLoading, error, refetch } = useRolePermissions();
  if (isLoading) return <PageSkeleton />;
  if (error || !data) return <ErrorState message={error?.message} onRetry={() => void refetch()} />;
  return <MatrixEditor initial={data} />;
}

const sameSet = (a: Permission[], b: Permission[]) => a.length === b.length && a.every((p) => b.includes(p));

function MatrixEditor({ initial }: { initial: RolePermissions }) {
  const [saved, setSaved] = useState(initial);
  const [draft, setDraft] = useState(initial);
  const [confirmReset, setConfirmReset] = useState(false);
  const save = useSaveRolePermissions();
  const dirty = ROLES.some((role) => !sameSet(draft[role], saved[role]));

  const toggle = (role: Role, permission: Permission, checked: boolean) =>
    setDraft((current) => ({
      ...current,
      [role]: checked ? [...current[role], permission] : current[role].filter((p) => p !== permission),
    }));

  return (
    <div className="space-y-4">
      <div role="note" className="flex gap-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
        <ShieldAlert className="size-5 shrink-0" aria-hidden />
        <p>These settings control what each role sees in the app. The backend must enforce the same permissions on every API request.</p>
      </div>
      <SectionCard
        title="Permission matrix"
        description="Administrators always have full access."
        action={dirty ? <span className="text-xs font-medium text-amber-600">Unsaved changes</span> : undefined}
        contentClassName="px-0"
      >
        <Table>
          <TableHeader className="bg-muted/60">
            <TableRow>
              <TableHead className="pl-6">Permission</TableHead>
              {ROLES.map((role) => (
                <TableHead key={role} className="w-32 text-center">{ROLE_LABELS[role]}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {PERMISSION_GROUPS.map((group) => (
              <PermissionGroupRows key={group.module} group={group} draft={draft} onToggle={toggle} />
            ))}
          </TableBody>
        </Table>
      </SectionCard>
      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <Button variant="outline" onClick={() => setConfirmReset(true)} disabled={save.isPending}>
          <RotateCcw /> Reset to defaults
        </Button>
        <Button variant="outline" onClick={() => setDraft(saved)} disabled={!dirty || save.isPending}>
          Discard changes
        </Button>
        <Button onClick={() => save.mutate(draft, { onSuccess: (result) => { setSaved(result); setDraft(result); } })} disabled={!dirty || save.isPending}>
          {save.isPending ? <Loader2 className="animate-spin" /> : <Save />} Save permissions
        </Button>
      </div>
      <ConfirmDialog
        open={confirmReset}
        onOpenChange={setConfirmReset}
        title="Reset all roles to default permissions?"
        description="Custom permissions for pharmacists and staff will be replaced. You can review before saving."
        confirmLabel="Reset"
        destructive={false}
        onConfirm={() => {
          setDraft(DEFAULT_ROLE_PERMISSIONS);
          setConfirmReset(false);
        }}
      />
    </div>
  );
}

interface GroupRowsProps {
  group: (typeof PERMISSION_GROUPS)[number];
  draft: RolePermissions;
  onToggle: (role: Role, permission: Permission, checked: boolean) => void;
}

function PermissionGroupRows({ group, draft, onToggle }: GroupRowsProps) {
  return (
    <>
      <TableRow className="bg-muted/30 hover:bg-muted/30">
        <TableCell colSpan={ROLES.length + 1} className="pl-6 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          {group.module}
        </TableCell>
      </TableRow>
      {group.permissions.map((permission) => (
        <TableRow key={permission.key}>
          <TableCell className="pl-6">
            <p className="font-medium">{permission.label}</p>
            <p className="font-mono text-xs text-muted-foreground">{permission.key}</p>
          </TableCell>
          {ROLES.map((role) => (
            <TableCell key={role} className="text-center">
              <span className="inline-flex items-center gap-1">
                <Checkbox
                  checked={role === "admin" || draft[role].includes(permission.key)}
                  disabled={role === "admin"}
                  onCheckedChange={(checked) => onToggle(role, permission.key, checked)}
                  aria-label={`${ROLE_LABELS[role]}: ${permission.label}`}
                />
                {role === "admin" && <Lock className="size-3 text-muted-foreground" aria-hidden />}
              </span>
            </TableCell>
          ))}
        </TableRow>
      ))}
    </>
  );
}
