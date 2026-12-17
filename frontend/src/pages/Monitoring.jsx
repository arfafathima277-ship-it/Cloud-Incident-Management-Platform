import { Activity, Clock3, Gauge, BellRing, CheckCircle2 } from "lucide-react";
import { useState, useEffect } from "react";
function Metric({icon:Icon,label,value,change,tone}) { return <div className="stat-card"><div className={`stat-icon ${tone}`}><Icon size={21}/></div><div className="stat-copy"><span>{label}</span><strong>{value}</strong><small className="green">↗ {change}</small></div></div>; }
function MiniTrend(){return <svg className="chart" viewBox="0 0 520 160" preserveAspectRatio="none">{[25,55,85,115,145].map(y=><line key={y} x1="35" y1={y} x2="510" y2={y} className="gridline"/>)}<polyline points="35,112 112,91 190,70 268,78 346,48 424,62 505,32" className="blue-line"/><polyline points="35,132 112,112 190,94 268,104 346,77 424,91 505,68" className="green-line"/>{["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((d,i)=><text key={d} x={35+i*78} y="158" className="axis-label">{d}</text>)}</svg>}
export default function Monitoring(){
 const services=[["Compute",99.9],["Database",99.8],["Networking",98.7],["Storage",99.9]];
 return <>
  <div className="monitor-toolbar"><span>Live service health overview</span><select defaultValue="Last 7 Days"><option>Last 7 Days</option><option>Last 24 Hours</option><option>Last 30 Days</option></select></div>
  <div className="stats-grid monitoring-stats">
   <Metric icon={Activity} label="System Uptime" value="99.9%" change="0.1%" tone="green"/>
   <Metric icon={Clock3} label="Avg. Resolution Time" value="28 min" change="12%" tone="blue"/>
   <Metric icon={Gauge} label="MTTR" value="32 min" change="15%" tone="purple"/>
   <Metric icon={BellRing} label="Active Alerts" value="3" change="1" tone="orange"/>
  </div>
  <div className="monitor-grid">
   <section className="panel service-panel"><h3>Service Health</h3>{services.map(([name,pct])=><div className="service-row" key={name}><span><i/> {name}</span><div className="progress"><b style={{width:`${pct}%`}}/></div><strong>{pct}%</strong><CheckCircle2 size={14}/></div>)}</section>
   <section className="panel trend-panel"><h3>Incident Trend</h3><MiniTrend/></section>
  </div>
 </>;
}
