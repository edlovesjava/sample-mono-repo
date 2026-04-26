import { isProfile, type CreateProfileInput, type Profile } from "./types.js";

export interface ProfileClientOptions {
  baseUrl: string;
  fetch?: typeof globalThis.fetch;
}

export class ProfileClient {
  private readonly baseUrl: string;
  private readonly fetchImpl: typeof globalThis.fetch;

  constructor(opts: ProfileClientOptions) {
    this.baseUrl = opts.baseUrl.replace(/\/$/, "");
    this.fetchImpl = opts.fetch ?? globalThis.fetch;
  }

  async list(): Promise<Profile[]> {
    const res = await this.fetchImpl(`${this.baseUrl}/profiles`);
    if (!res.ok) throw new Error(`list failed: ${res.status}`);
    const data: unknown = await res.json();
    if (!Array.isArray(data) || !data.every(isProfile)) {
      throw new Error("list: malformed response");
    }
    return data;
  }

  async create(input: CreateProfileInput): Promise<Profile> {
    const res = await this.fetchImpl(`${this.baseUrl}/profiles`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(input),
    });
    if (!res.ok) throw new Error(`create failed: ${res.status}`);
    const data: unknown = await res.json();
    if (!isProfile(data)) throw new Error("create: malformed response");
    return data;
  }
}
