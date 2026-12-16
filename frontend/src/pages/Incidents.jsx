
import { useState, useEffect } from "react";
import { Search, RefreshCw, ChevronDown, ChevronLeft, ChevronRight, MoreHorizontal, CalendarDays } from "lucide-react";
import { IncidentTable } from "./Dashboard";


useEffect(() => {
  fetch("http://127.0.0.1:8000/incidents")
    .then((res) => res.json())
    .then(setIncidents);
}, []);

const data = [
 ["INC-001","EC2 Instance Unavailable","Critical","Open","Arfa","Dec 14, 2026, 14:30"],
 ["INC-002","API Gateway Failure","High","In Progress","Rahul","Dec 14, 2026, 13:45"],
 ["INC-003","Database Connection Timeout","Medium","Resolved","John","Dec 13, 2026, 16:20"],
 ["INC-004","High CPU Utilization","High","Open","Sarah","Dec 13, 2026, 15:10"],
 ["INC-005","Memory Leak Detected","Medium","In Progress","David","Dec 12, 2026, 11:20"],
 ["INC-006","S3 Bucket Access Denied","High","Open","Arfa","Dec 12, 2026, 09:15"],
 ["INC-007","Service Health Check Failed","Low","Resolved","Rahul","Dec 11, 2026, 18:40"],
];
export default function Incidents({ search = "" }) {
  const [severity,setSeverity] = useState("All Severities");
  const [status,setStatus] = useState("All Statuses");
  const [assignee,setAssignee] = useState("All Assignees");
  const [query,setQuery] = useState("");
  const [page,setPage] = useState(1);
  const filtered = useMemo(() => data.filter(r =>
    (severity==="All Severities" || r[2]===severity) &&
    (status==="All Statuses" || r[3]===status) &&
    (assignee==="All Assignees" || r[4]===assignee) &&
    r.join(" ").toLowerCase().includes((query || search).toLowerCase())
  ),[severity,status,assignee,query,search]);
  const rows = filtered.slice((page-1)*5,page*5);
  return <section className="panel incidents-panel">
    <div className="filter-toolbar">
      <select value={severity} onChange={e=>{setSeverity(e.target.value);setPage(1)}}><option>All Severities</option>{["Critical","High","Medium","Low"].map(x=><option key={x}>{x}</option>)}</select>
      <select value={status} onChange={e=>{setStatus(e.target.value);setPage(1)}}><option>All Statuses</option>{["Open","In Progress","Resolved"].map(x=><option key={x}>{x}</option>)}</select>
      <select value={assignee} onChange={e=>{setAssignee(e.target.value);setPage(1)}}><option>All Assignees</option>{["Arfa","Rahul","John","Sarah","David"].map(x=><option key={x}>{x}</option>)}</select>
      <button className="filter-button"><CalendarDays size={15}/> Select Date Range <ChevronDown size={13}/></button>
      <button className="filter-button refresh" onClick={()=>{setSeverity("All Severities");setStatus("All Statuses");setAssignee("All Assignees");setQuery("");setPage(1)}}><RefreshCw size={14}/> Refresh</button>
    </div>
    <div className="incidents-table-heading"><h3>Incidents List</h3><div className="table-search"><Search size={14}/><input placeholder="Search incidents..." value={query} onChange={e=>setQuery(e.target.value)}/></div></div>
    <div className="table-wrap"><table><thead><tr>{["Incident ID","Title","Severity","Status","Assigned To","Date","Actions"].map(x=><th key={x}>{x}</th>)}</tr></thead>
      <tbody>{rows.map(r=><tr key={r[0]}>{r.map((v,i)=><td key={i}>{i===2?<span className={`pill ${v.toLowerCase()}`}>{v}</span>:i===3?<span className={`pill ${v.toLowerCase().replace(" ","-")}`}>{v}</span>:v}</td>)}<td><button className="more-btn"><MoreHorizontal size={17}/></button></td></tr>)}</tbody>
    </table></div>
    <div className="pagination"><span>Showing {filtered.length ? (page-1)*5+1 : 0}-{Math.min(page*5,filtered.length)} of {filtered.length} incidents</span><div><button onClick={()=>setPage(Math.max(1,page-1))}><ChevronLeft size={15}/></button><button className="current-page">{page}</button><button onClick={()=>setPage(page+1)} disabled={page*5>=filtered.length}>2</button><button disabled>3</button><span>...</span><button disabled>26</button><button onClick={()=>setPage(page+1)} disabled={page*5>=filtered.length}><ChevronRight size={15}/></button></div></div>
  </section>;
}
