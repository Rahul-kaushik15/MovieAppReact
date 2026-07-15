import { Link } from "react-router-dom";
const Header = ({ data }) => {
  const type = data.media_type || (data.first_air_date ? "tv" : "movie");
  const image = data.backdrop_path || data.poster_path;
  return <header className="hero" style={{backgroundImage:`linear-gradient(90deg,rgba(8,11,18,.94) 0%,rgba(8,11,18,.62) 48%,rgba(8,11,18,.16) 100%),linear-gradient(0deg,#080b12 0%,transparent 50%),url(https://image.tmdb.org/t/p/original${image})`}}>
    <div className="hero-content">
      <span className="hero-kicker"><i className="ri-sparkling-fill" /> Featured today</span>
      <h1>{data.title || data.name || data.original_name}</h1>
      <p>{data.overview || "Discover today's featured title."}</p>
      <div className="hero-meta"><span><i className="ri-calendar-line" /> {data.release_date || data.first_air_date || "Coming soon"}</span><span><i className="ri-star-fill" style={{color:'#fbbf24'}} /> {data.vote_average?.toFixed(1)} rating</span><span>{type.toUpperCase()}</span></div>
      <Link to={`/${type}/details/${data.id}/trailer`} className="primary-btn"><i className="ri-play-fill" /> Watch trailer</Link>
    </div>
  </header>;
};
export default Header;
