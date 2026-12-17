import { useState } from "react";
import { useState, useEffect } from "react";
import { Download } from "lucide-react";
function Bars(){return <div className="bar-chart">{[["Nov 16",48,60],["Nov 23",55,69],["Nov 30",61,76],["Dec 07",52,68],["Dec 14",72,83]].map(([d,a,b])=><div className="bar-group" key={d}><div className="bars"><i style={{height:`${a}%`}}/><i style={{height:`${b}%`}}/></div><span>{d}</span></div>)}</div>}
export default function Reports(){
 const [tab,setTab]=useState("Overview");
 return <>
  <div className="report-toolbar"><div className="tabs">{["Overview","Incidents","Performance","Services"].map(t=><button key={t} className={tab===t?"selected":""} onClick={()=>setTab(t)}>{t}</button>)}</div><select defaultValue="Last 30 Days"><option>Last 30 Days</option><option>Last 7 Days</option><option>Last 90 Days</option></select></div>
  <div className="reports-grid">
   <section className="panel report-chart"><div className="panel-title"><h3>{tab} Trends</h3><span className="chart-key">🔵 Total　🟢 Resolved</span></div><Bars/></section>
   <section className="panel severity-panel"><h3>Incident by Severity</h3><div className="severity-content"><div className="severity-donut"><div><b>128</b><span>Total</span></div></div><div className="legend"><span><i className="dot red-bg"/>Critical <b>22%</b></span><span><i className="dot orange-bg"/>High <b>34%</b></span><span><i className="dot yellow-bg"/>Medium <b>28%</b></span><span><i className="dot green-bg"/>Low <b>16%</b></span></div></div></section>
  </div>
  <section className="panel report-summary"><div className="panel-title"><h3>Report Summary</h3><button className="secondary-btn"><Download size={14}/> Export report</button></div><p>Incident volume and resolution performance for the selected reporting period.</p><div className="summary-numbers"><div><span>Total recorded</span><b>128</b></div><div><span>Resolved</span><b>88</b></div><div><span>Resolution rate</span><b>68.75%</b></div></div></section>
 </>;
}
