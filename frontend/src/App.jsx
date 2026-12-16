
import { useState } from "react";

import {
  LayoutDashboard,
  AlertTriangle,
  Plus,
  Activity,
  FileText,
  Settings as SettingsIcon
} from "lucide-react";

import Dashboard from "./pages/Dashboard";
import Incidents from "./pages/Incidents";
import CreateIncident from "./pages/CreateIncident";
import Monitoring from "./pages/Monitoring";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

import "./styles.css";

const navigation = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "incidents", label: "Incidents", icon: AlertTriangle },
  { id: "create", label: "Create Incident", icon: Plus },
  { id: "monitoring", label: "Monitoring", icon: Activity },
  { id: "reports", label: "Reports", icon: FileText },
  { id: "settings", label: "Settings", icon: SettingsIcon },
];

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [search, setSearch] = useState("");

  const titles = {
    dashboard: ["Welcome back, Arfa!", "Monitor and manage your cloud incidents."],
    incidents: ["Incidents", "View and manage all cloud incidents."],
    create: ["Create Incident", "Report a new cloud incident."],
    monitoring: ["Monitoring", "Track system health and incident metrics."],
    reports: ["Reports", "View detailed reports and analytics."],
    settings: ["Settings", "Manage your preferences and system configuration."]
  };

  const pages = {
    dashboard: <Dashboard onViewAll={() => setPage("incidents")} />,
    incidents: <Incidents search={search} />,
    create: <CreateIncident onCreated={() => setPage("incidents")} />,
    monitoring: <Monitoring />,
    reports: <Reports />,
    settings: <Settings />
  };

  return (
    <div className="app-shell">
      <Sidebar
        navigation={navigation}
        activePage={page}
        onNavigate={setPage}
      />

      <div className="main-area">
        <Topbar
          search={search}
          setSearch={setSearch}
          onCreate={() => setPage("create")}
        />

        <main className="page-content">
          <div className="page-heading">
            <div>
              <h1>{titles[page][0]}</h1>
              <p>{titles[page][1]}</p>
            </div>

            {page !== "create" && page !== "settings" && (
              <button
                className="primary-btn"
                onClick={() => setPage("create")}
              >
                + Create Incident
              </button>
            )}
          </div>

          {pages[page]}
        </main>
      </div>
    </div>
  );
}

const handleSubmit = async (e) => {
  e.preventDefault();

  const res = await fetch("http://127.0.0.1:8000/incidents", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, description, severity, assigned_to: assignedTo || null })
  });

  if (res.ok) {
    setTitle(""); setDescription(""); setSeverity("Low"); setAssignedTo("");
    // reload the list here, e.g. fetchIncidents()
  }
};

// <form onSubmit={handleSubmit}> ... </form>
