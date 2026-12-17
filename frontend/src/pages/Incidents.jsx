import { useState, useEffect, useMemo } from "react";
import { Search, RefreshCw, ChevronDown, ChevronLeft, ChevronRight, MoreHorizontal, CalendarDays } from "lucide-react";

const API = "http://127.0.0.1:8000";
const PAGE_SIZE = 5;

const cap = (s = "") => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();

// Backend incident -> table row [id, title, severity, status, assignee, date]
const toRow = (i) => [
  `INC-${String(i.id).padStart(3, "0")}`,
  i.title,
  cap(i.severity),
  i.status,
  i.assigned_to || "Unassigned",
  new Date(/Z$|[+-]\d\d:\d\d$/.test(i.created_at) ? i.created_at : i.created_at + "Z").toLocaleString(),
];

export default function Incidents({ search = "" }) {
  const [data, setData] = useState([]);
  const [error, setError] = useState("");
  const [severity, setSeverity] = useState("All Severities");
  const [status, setStatus] = useState("All Statuses");
  const [assignee, setAssignee] = useState("All Assignees");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const loadIncidents = () => {
    fetch(`${API}/incidents`)
      .then((res) => {
        if (!res.ok) throw new Error("Server error " + res.status);
        return res.json();
      })
      .then((list) => {
        setData(Array.isArray(list) ? list.map(toRow) : []);
        setError("");
      })
      .catch(() => setError("Cannot connect to backend"));
  };

  useEffect(() => {
    loadIncidents();
  }, []);

  const assignees = useMemo(() => [...new Set(data.map((r) => r[4]))], [data]);

  const filtered = useMemo(
    () =>
      data.filter(
        (r) =>
          (severity === "All Severities" || r[2] === severity) &&
          (status === "All Statuses" || r[3] === status) &&
          (assignee === "All Assignees" || r[4] === assignee) &&
          r.join(" ").toLowerCase().includes((query || search).toLowerCase())
      ),
    [data, severity, status, assignee, query, search]
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const rows = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const resetAndRefresh = () => {
    setSeverity("All Severities");
    setStatus("All Statuses");
    setAssignee("All Assignees");
    setQuery("");
    setPage(1);
    loadIncidents();
  };

  return (
    <section className="panel incidents-panel">
      <div className="filter-toolbar">
        <select value={severity} onChange={(e) => { setSeverity(e.target.value); setPage(1); }}>
          <option>All Severities</option>
          {["Critical", "High", "Medium", "Low"].map((x) => <option key={x}>{x}</option>)}
        </select>
        <select value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
          <option>All Statuses</option>
          {["Open", "In Progress", "Resolved"].map((x) => <option key={x}>{x}</option>)}
        </select>
        <select value={assignee} onChange={(e) => { setAssignee(e.target.value); setPage(1); }}>
          <option>All Assignees</option>
          {assignees.map((x) => <option key={x}>{x}</option>)}
        </select>
        <button className="filter-button"><CalendarDays size={15} /> Select Date Range <ChevronDown size={13} /></button>
        <button className="filter-button refresh" onClick={resetAndRefresh}><RefreshCw size={14} /> Refresh</button>
      </div>

      <div className="incidents-table-heading">
        <h3>Incidents List</h3>
        <div className="table-search">
          <Search size={14} />
          <input placeholder="Search incidents..." value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} />
        </div>
      </div>

      {error && <p style={{ color: "crimson", padding: "0 16px" }}>{error}</p>}

      <div className="table-wrap">
        <table>
          <thead>
            <tr>{["Incident ID", "Title", "Severity", "Status", "Assigned To", "Date", "Actions"].map((x) => <th key={x}>{x}</th>)}</tr>
          </thead>
          <tbody>
            {rows.length === 0 && !error && (
              <tr><td colSpan={7}>No incidents found.</td></tr>
            )}
            {rows.map((r) => (
              <tr key={r[0]}>
                {r.map((v, i) => (
                  <td key={i}>
                    {i === 2 ? <span className={`pill ${v.toLowerCase()}`}>{v}</span>
                      : i === 3 ? <span className={`pill ${v.toLowerCase().replace(" ", "-")}`}>{v}</span>
                      : v}
                  </td>
                ))}
                <td><button className="more-btn"><MoreHorizontal size={17} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="pagination">
        <span>Showing {filtered.length ? (page - 1) * PAGE_SIZE + 1 : 0}-{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length} incidents</span>
        <div>
          <button onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1}><ChevronLeft size={15} /></button>
          <button className="current-page">{page}</button>
          <button onClick={() => setPage(page + 1)} disabled={page >= totalPages}><ChevronRight size={15} /></button>
        </div>
      </div>
    </section>
  );
}