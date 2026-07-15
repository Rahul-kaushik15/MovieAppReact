import BrowsePage from "./BrowsePage";
export default function Movies(){return <BrowsePage heading="Movies" mediaType="movie" category="popular" options={["popular","top_rated","upcoming","now_playing"]} endpoint={(category,_extra,page)=>`/movie/${category}?page=${page}`}/>}
