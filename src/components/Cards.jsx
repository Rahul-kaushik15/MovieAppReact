import { Link } from "react-router-dom";

const Cards = ({ data = [], title }) => <div className="card-grid">
  {data.map(c => {
    const name = c.title || c.name || c.original_name || c.original_title || "Untitled";
    const year = (c.release_date || c.first_air_date || "").slice(0,4);
    return <Link to={`/${(c.media_type || title || "movie").toLowerCase()}/details/${c.id}`} key={`${c.media_type || title}-${c.id}`} className="media-card">
      <div className="poster-wrap">
        <img loading="lazy" src={c.poster_path || c.profile_path ? `https://image.tmdb.org/t/p/w500${c.poster_path || c.profile_path}` : "/logo.svg"} alt={name} />
        {c.vote_average > 0 && <span className="score">{Math.round(c.vote_average * 10)}%</span>}
      </div>
      <h2 className="card-title">{name}</h2>
      <p className="card-subtitle">{year || (c.known_for_department ?? "Featured")}</p>
    </Link>;
  })}
</div>;
export default Cards;
