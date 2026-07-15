import BrowsePage from "./BrowsePage";
export default function TvShows(){return <BrowsePage heading="TV Shows" mediaType="tv" category="airing_today" options={[{label:"Airing Today",value:"airing_today"},{label:"On The Air",value:"on_the_air"},"popular",{label:"Top Rated",value:"top_rated"}]} endpoint={(category,_extra,page)=>`/tv/${category}?page=${page}`}/>}
