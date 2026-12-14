import { Search, Bell, ChevronDown } from "lucide-react";

export default function Topbar({ search, setSearch, onCreate }) {
  return (
    <header className="topbar">
      <div className="global-search">
        <Search size={16}/>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search incidents..."/>
      </div>
      <div className="top-actions">
        <button className="icon-btn notification" aria-label="Notifications"><Bell size={18}/><i/></button>
        <button className="profile"><span className="avatar">A</span><strong>Arfa</strong><ChevronDown size={14}/></button>
      </div>
    </header>
  );
}
