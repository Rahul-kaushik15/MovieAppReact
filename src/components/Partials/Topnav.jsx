import axios from "../../utils/axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Topnav = () => {
  const [query, setQuery] = useState("");
  const [searches, setSearches] = useState([]);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (!query.trim()) { setSearches([]); return; }
    const timer = setTimeout(async () => {
      setPending(true);
      try { const { data } = await axios.get(`/search/multi?query=${encodeURIComponent(query)}`); setSearches(data.results || []); }
      catch { setSearches([]); }
      finally { setPending(false); }
    }, 350);
    return () => clearTimeout(timer);
  }, [query]);

  return <div className="top-nav">
    <div className="search-box"><i className="ri-search-line" />
      <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search movies, shows and people" aria-label="Search" />
      {query && <button onClick={() => setQuery("")} aria-label="Clear search"><i className="ri-close-line" /></button>}
    </div>
    {query && <div className="search-results">
      {pending && <div className="search-result">Searching…</div>}
      {!pending && searches.slice(0, 8).map(s => <Link onClick={() => setQuery("")} key={`${s.media_type}-${s.id}`} to={`/${s.media_type}/details/${s.id}`} className="search-result">
        <img src={s.poster_path || s.profile_path ? `https://image.tmdb.org/t/p/w92${s.poster_path || s.profile_path}` : "/logo.svg"} alt="" />
        <span><strong>{s.title || s.name}</strong><br/><small>{s.media_type?.toUpperCase()}</small></span>
      </Link>)}
      {!pending && !searches.length && <div className="search-result">No results found</div>}
    </div>}
  </div>;
};
export default Topnav;
