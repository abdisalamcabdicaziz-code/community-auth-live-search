import { useState } from "react";
import { useAuth } from "../auth/AuthContext";

export function JoinButton({ communityId, initialJoined = false, onToggle }) {
  const { user } = useAuth();
  const [joined, setJoined] = useState(initialJoined);
  const [busy, setBusy] = useState(false);

  async function handleClick() {
    if (!user || busy) return;
    setBusy(true);
    const token = localStorage.getItem("auth_token");
    const method = joined ? "DELETE" : "POST";

    try {
      const res = await fetch(`/api/communities/${communityId}/membership`, {
        method,
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Membership update failed");
      const next = !joined;
      setJoined(next);
      onToggle?.(communityId, next);
    } finally {
      setBusy(false);
    }
  }

  return (
    <button type="button" disabled={!user || busy} onClick={handleClick}>
      {!user ? "Sign in to join" : joined ? "Joined" : "Join"}
    </button>
  );
}
