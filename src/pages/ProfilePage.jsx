import { useEffect, useState } from "react";
import { useAuth } from "../auth/AuthContext";

export function ProfilePage() {
  const { user, refreshMe } = useAuth();
  const [displayName, setDisplayName] = useState(user?.displayName || "");
  const [bio, setBio] = useState(user?.bio || "");
  const [status, setStatus] = useState("");

  useEffect(() => {
    setDisplayName(user?.displayName || "");
    setBio(user?.bio || "");
  }, [user]);

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("Saving...");
    const token = localStorage.getItem("auth_token");

    try {
      const res = await fetch("/api/users/me", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ displayName, bio }),
      });
      if (!res.ok) throw new Error("Failed to update profile");
      await refreshMe();
      setStatus("Profile updated.");
    } catch (err) {
      setStatus(err.message);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>My Profile</h1>
      <label>
        Display Name
        <input
          type="text"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          required
        />
      </label>
      <label>
        Bio
        <textarea
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          rows={4}
        />
      </label>
      <button type="submit">Save Changes</button>
      {status && <p>{status}</p>}
    </form>
  );
}
