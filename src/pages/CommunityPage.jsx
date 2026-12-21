import { useEffect, useState } from "react";
import { useDebounce } from "../hooks/useDebounce";
import { JoinButton } from "../components/JoinButton";

export function CommunityPage() {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 300);
  const [communities, setCommunities] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchCommunities() {
      setLoading(true);
      try {
        const res = await fetch(
          `/api/communities?search=${encodeURIComponent(debouncedQuery)}`,
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error("Search failed");
        const data = await res.json();
        setCommunities(Array.isArray(data) ? data : data.items || []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setCommunities([]);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchCommunities();
    return () => controller.abort();
  }, [debouncedQuery]);

  return (
    <div>
      <h1>Communities</h1>
      <input
        type="search"
        placeholder="Search communities..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {loading && <p>Searching...</p>}

      <ul>
        {communities.map((c) => (
          <li key={c.id} style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            <span>{c.name}</span>
            <JoinButton communityId={c.id} initialJoined={Boolean(c.joined)} />
          </li>
        ))}
      </ul>
    </div>
  );
}
