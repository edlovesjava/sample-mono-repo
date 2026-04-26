import { ProfileClient, type Profile } from "@profile/sdk";
import { useEffect, useState } from "react";

const client = new ProfileClient({ baseUrl: "/api" });

export function App() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [username, setUsername] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function refresh() {
    try {
      setProfiles(await client.list());
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    }
  }

  useEffect(() => {
    void refresh();
  }, []);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      await client.create({ username, displayName, email });
      setUsername("");
      setDisplayName("");
      setEmail("");
      await refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    }
  }

  return (
    <main style={{ fontFamily: "system-ui", maxWidth: 640, margin: "2rem auto" }}>
      <h1>Profiles</h1>

      <form onSubmit={onSubmit} style={{ display: "grid", gap: 8, marginBottom: 24 }}>
        <input
          aria-label="username"
          placeholder="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          aria-label="displayName"
          placeholder="display name"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
        />
        <input
          aria-label="email"
          placeholder="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button type="submit">Create profile</button>
      </form>

      {error && <p role="alert" style={{ color: "crimson" }}>{error}</p>}

      <ul data-testid="profile-list">
        {profiles.map((p) => (
          <li key={p.id}>
            <strong>{p.displayName}</strong> @{p.username} &mdash; {p.email}
          </li>
        ))}
      </ul>
    </main>
  );
}
