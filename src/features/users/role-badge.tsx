import type { Role } from "@/types";
import { StatusBadge, type BadgeTone } from "@/components/common/status-badge";
import { ROLE_LABELS } from "@/lib/constants/permissions";

const TONES: Record<Role, BadgeTone> = { admin: "navy", pharmacist: "success", staff: "info" };

export function RoleBadge({ role }: { role: Role }) {
  return <StatusBadge tone={TONES[role]} label={ROLE_LABELS[role]} />;
}

export const ROLE_OPTIONS = (Object.keys(ROLE_LABELS) as Role[]).map((value) => ({ value, label: ROLE_LABELS[value] }));
