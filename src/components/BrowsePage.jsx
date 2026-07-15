import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import InfiniteScroll from "react-infinite-scroll-component";
import axios from "../utils/axios";
import Cards from "./Cards";
import Dropdown from "./Partials/Dropdown";
import Topnav from "./Partials/Topnav";
import Loading from "./Loading";

const BrowsePage = ({ heading, endpoint, mediaType, category="popular", options=[], extraFilter }) => {
  const navigate=useNavigate(); const [selected,setSelected]=useState(category); const [extra,setExtra]=useState(extraFilter?.defaultValue); const [items,setItems]=useState([]); const [page,setPage]=useState(1); const [more,setMore]=useState(true); const [busy,setBusy]=useState(true);
  const load=async(reset=false)=>{ const next=reset?1:page; try { const {data}=await axios.get(endpoint(selected,extra,next)); setItems(v=>reset?data.results:[...v,...data.results]); setPage(next+1); setMore(data.page < data.total_pages); } finally { setBusy(false); } };
  useEffect(()=>{ document.title=`SCSDB | ${heading}`; setBusy(true); setItems([]); setPage(1); setMore(true); load(true); },[selected,extra]);
  if(busy && !items.length) return <Loading/>;
  return <main className="browse-page"><header className="browse-toolbar"><button className="back-btn" onClick={()=>navigate(-1)}><i className="ri-arrow-left-line"/></button><h1 className="section-title">{heading}<small>{selected.replaceAll("_"," ").toUpperCase()}</small></h1><Topnav/><div className="filter-group">{options.length>0&&<Dropdown title="Category" options={options} func={e=>setSelected(e.target.value)}/>} {extraFilter&&<Dropdown title={extraFilter.title} options={extraFilter.options} func={e=>setExtra(e.target.value)}/>}</div></header><InfiniteScroll dataLength={items.length} next={()=>load(false)} hasMore={more} loader={<p style={{textAlign:'center',padding:24}}>Loading more…</p>}><Cards data={items} title={mediaType}/></InfiniteScroll></main>;
};
export default BrowsePage;
