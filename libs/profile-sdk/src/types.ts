export interface Profile {
  id: string;
  username: string;
  displayName: string;
  email: string;
  createdAt: string;
}

export type CreateProfileInput = Omit<Profile, "id" | "createdAt">;

export function isProfile(value: unknown): value is Profile {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.id === "string" &&
    typeof v.username === "string" &&
    typeof v.displayName === "string" &&
    typeof v.email === "string" &&
    typeof v.createdAt === "string"
  );
}
