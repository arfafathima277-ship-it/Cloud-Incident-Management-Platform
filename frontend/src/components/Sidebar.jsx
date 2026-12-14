import { Cloud, Activity } from "lucide-react";

export default function Sidebar({ navigation, activePage, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark"><Cloud size={27}/></div>
        <div><strong>Cloud Incident</strong><span>Manager</span></div>
      </div>
      <nav className="side-nav">
        {navigation.map(({ id, label, icon: Icon }) => (
          <button key={id} className={`nav-item ${activePage === id ? "active" : ""}`} onClick={() => onNavigate(id)}>
            <Icon size={17}/><span>{label}</span>
          </button>
        ))}
      </nav>
      <div className="system-card">
        <strong>System Status</strong>
        <div className="operational"><i/> All Systems Operational</div>
        <svg viewBox="0 0 190 45" className="mini-line" aria-label="System activity">
          <polyline points="0,32 18,25 33,29 48,16 63,25 78,19 94,30 110,17 126,23 143,8 160,17 176,5 190,12"/>
        </svg>
      </div>
      <div className="sidebar-foot"><Activity size={13}/> Cloud operations</div>
    </aside>
  );
}
