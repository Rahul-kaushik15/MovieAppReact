import { useEffect, useState } from "react";
import Sidenav from "./Partials/Sidenav";
import Topnav from "./Partials/Topnav";
import Header from "./Partials/Header";
import axios from "../utils/axios";
import HorizantalCards from "./Partials/HorizantalCards";
import Dropdown from "./Partials/Dropdown";
import Loading from "./Loading";

const Home = () => {
  const [wallpaper,setWallpaper] = useState(null);
  const [trending,setTrending] = useState([]);
  const [category,setCategory] = useState("all");
  useEffect(() => { document.title="SCSDB | Discover"; axios.get("/trending/all/day").then(({data})=>setWallpaper(data.results[Math.floor(Math.random()*Math.min(data.results.length,10))])); },[]);
  useEffect(() => { axios.get(`/trending/${category}/day`).then(({data})=>setTrending(data.results || [])); },[category]);
  if (!wallpaper || !trending.length) return <Loading />;
  return <><Sidenav/><main className="main-content">
    <div style={{position:'absolute',top:22,right:'clamp(20px,4vw,48px)',left:'auto',width:'min(520px,calc(100% - 40px))',zIndex:90}}><Topnav/></div>
    <Header data={wallpaper}/>
    <div className="home-toolbar"><div><p className="nav-label" style={{margin:'0 0 6px'}}>What everyone is watching</p><h2 className="section-title">Trending now</h2></div><Dropdown title="Filter" options={["all","movie","tv"]} func={e=>setCategory(e.target.value)}/></div>
    <HorizantalCards data={trending}/>
  </main></>;
};
export default Home;
