import BrowsePage from "./BrowsePage";
export default function Trending(){return <BrowsePage heading="Trending" category="all" options={["all","movie","tv"]} extraFilter={{title:"Window",defaultValue:"day",options:["day","week"]}} endpoint={(category,duration,page)=>`/trending/${category}/${duration}?page=${page}`}/>}
