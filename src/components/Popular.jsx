import BrowsePage from "./BrowsePage";
export default function Popular(){return <BrowsePage heading="Popular" mediaType="movie" category="movie" options={["movie","tv"]} endpoint={(category,_extra,page)=>`/${category}/popular?page=${page}`}/>}
