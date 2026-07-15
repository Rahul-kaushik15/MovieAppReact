import { Link } from "react-router-dom";
const HorizantalCards = ({ data = [] }) => <div className="horizontal-row">
  {data.map(d => <Link to={`/${d.media_type || (d.first_air_date ? "tv" : "movie")}/details/${d.id}`} key={`${d.media_type}-${d.id}`} className="horizontal-card">
    <img loading="lazy" src={d.backdrop_path || d.poster_path ? `https://image.tmdb.org/t/p/w500${d.backdrop_path || d.poster_path}` : "/logo.svg"} alt={d.title || d.name || ""} />
    <div className="horizontal-copy"><h3>{d.title || d.name || d.original_name}</h3><p>{d.overview ? `${d.overview.slice(0,82)}${d.overview.length > 82 ? "…" : ""}` : "Discover more about this title."}</p></div>
  </Link>)}
</div>;
export default HorizantalCards;
