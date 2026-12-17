import { ShieldAlert, AlertCircle, RefreshCw, CheckCircle2, ArrowUpRight } from "lucide-react";
import { useState, useEffect } from "react";
const incidents = [
  ["INC-001","EC2 Instance Unavailable","Critical","Open","Arfa","Dec 14, 2026, 14:30"],
  ["INC-002","API Gateway Failure","High","In Progress","Rahul","Dec 14, 2026, 13:45"],
  ["INC-003","Database Connection Timeout","Medium","Resolved","John","Dec 13, 2026, 16:20"],
  ["INC-004","High CPU Utilization","High","Open","Sarah","Dec 13, 2026, 15:10"],
];

function Stat({ icon: Icon, label, value, change, tone }) {
  return <div className="stat-card"><div className={`stat-icon ${tone}`}><Icon size={22}/></div><div className="stat-copy"><span>{label}</span><strong>{value}</strong><small className={tone}>↗ {change}</small></div></div>;
}
function TrendChart() {
  return <svg className="chart" viewBox="0 0 520 160" preserveAspectRatio="none">
    {[25,55,85,115,145].map(y=><line key={y} x1="35" y1={y} x2="510" y2={y} className="gridline"/>)}
    <polyline points="35,112 112,91 190,70 268,78 346,48 424,62 505,32" className="blue-line"/>
    <polyline points="35,132 112,112 190,94 268,104 346,77 424,91 505,68" className="green-line"/>
    {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((d,i)=><text key={d} x={35+i*78} y="158" className="axis-label">{d}</text>)}
  </svg>;
}
export default function Dashboard({ onViewAll }) {
  return <>
    <div className="stats-grid">
      <Stat icon={ShieldAlert} label="Total Incidents" value="128" change="12%" tone="blue"/>
      <Stat icon={AlertCircle} label="Open Incidents" value="24" change="8%" tone="red"/>
      <Stat icon={RefreshCw} label="In Progress" value="16" change="5%" tone="orange"/>
      <Stat icon={CheckCircle2} label="Resolved" value="88" change="20%" tone="green"/>
    </div>
    <div className="dashboard-grid">
      <section className="panel overview-panel">
        <h3>Incident Overview</h3>
        <div className="overview-content">
          <div className="donut"><div><b>128</b><span>Total</span></div></div>
          <div className="legend">
            <span><i className="dot blue-bg"/>Resolved <b>69%</b></span>
            <span><i className="dot orange-bg"/>In Progress <b>13%</b></span>
            <span><i className="dot red-bg"/>Open <b>18%</b></span>
          </div>
        </div>
      </section>
      <section className="panel trend-panel">
        <div className="panel-title"><h3>Incident Trend</h3><span className="chart-key">🔵 Total　🟢 Resolved</span></div>
        <TrendChart/>
      </section>
    </div>
    <section className="panel table-panel">
      <div className="panel-title"><h3>Recent Incidents</h3><button className="text-btn" onClick={onViewAll}>View All →</button></div>
      <IncidentTable rows={incidents}/>
    </section>
  </>;
}
export function IncidentTable({ rows }) {
  return <div className="table-wrap"><table><thead><tr>{["Incident ID","Title","Severity","Status","Assigned To","Date"].map(x=><th key={x}>{x}</th>)}</tr></thead>
    <tbody>{rows.map(r=><tr key={r[0]}>{r.map((v,i)=><td key={i}>{i===2?<span className={`pill ${v.toLowerCase()}`}>{v}</span>:i===3?<span className={`pill ${v.toLowerCase().replace(" ","-")}`}>{v}</span>:v}</td>)}</tr>)}</tbody></table></div>;
}
