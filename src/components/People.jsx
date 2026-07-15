import BrowsePage from "./BrowsePage";
export default function People(){return <BrowsePage heading="Popular People" mediaType="person" endpoint={(_category,_extra,page)=>`/person/popular?page=${page}`}/>}
