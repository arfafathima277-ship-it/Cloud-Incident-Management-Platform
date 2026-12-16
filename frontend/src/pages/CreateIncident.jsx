import { useState } from "react";
import { ShieldAlert, CheckCircle2, Cloud, ShieldCheck } from "lucide-react";

const handleSubmit = async (e) => {
  e.preventDefault();
  const res = await fetch("http://127.0.0.1:8000/incidents", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title,
      description,
      severity,
      assigned_to: assignedTo || null,
    }),
  });
  if (res.ok) {
    setSubmitted(true); // keep whatever shows the "Incident created" screen
  }
};

export default function CreateIncident({ onCreated }) {
  const [form,setForm] = useState({title:"",service:"",severity:"",assignee:"",description:"",priority:""});
  const [submitted,setSubmitted] = useState(false);
  const update = e => setForm({...form,[e.target.name]:e.target.value});
  const submit = e => { e.preventDefault(); setSubmitted(true); };
  return <div className="create-layout">
    <section className="panel create-panel">
      {submitted ? <div className="success-state"><CheckCircle2 size={42}/><h2>Incident created</h2><p>Your incident has been added to the local demo list.</p><button className="primary-btn" onClick={onCreated}>View Incidents</button></div> :
      <form onSubmit={submit} className="incident-form">
        <div className="form-grid">
          <label>Incident Title <em>*</em><input name="title" value={form.title} onChange={update} placeholder="Enter incident title..." required/></label>
          <label>Service Affected <em>*</em><select name="service" value={form.service} onChange={update} required><option value="">Select service...</option>{["EC2","S3","API Gateway","RDS / Database","VPC / Networking","Other"].map(x=><option key={x}>{x}</option>)}</select></label>
          <label>Severity <em>*</em><select name="severity" value={form.severity} onChange={update} required><option value="">Select severity...</option>{["Critical","High","Medium","Low"].map(x=><option key={x}>{x}</option>)}</select></label>
          <label>Assign To <em>*</em><select name="assignee" value={form.assignee} onChange={update} required><option value="">Select team member...</option>{["Arfa","Rahul","John","Sarah","David"].map(x=><option key={x}>{x}</option>)}</select></label>
          <label className="full-field">Description <em>*</em><textarea name="description" value={form.description} onChange={update} placeholder="Provide detailed description..." required/></label>
          <label>Priority<select name="priority" value={form.priority} onChange={update}><option value="">Select priority...</option>{["P1 - Urgent","P2 - High","P3 - Normal","P4 - Low"].map(x=><option key={x}>{x}</option>)}</select></label>
        </div>
        <div className="form-actions"><button className="primary-btn" type="submit">Create Incident</button><button className="secondary-btn" type="reset" onClick={()=>setForm({title:"",service:"",severity:"",assignee:"",description:"",priority:""})}>Cancel</button></div>
      </form>}
    </section>
    <aside className="create-aside">
      <section className="panel tips-panel"><h3><ShieldCheck size={17}/> Quick Tips</h3>{["Provide a clear and concise title","Select appropriate severity","Include relevant details"].map(x=><p key={x}><CheckCircle2 size={14}/>{x}</p>)}</section>
      <div className="cloud-illustration"><Cloud size={100}/><ShieldAlert size={36}/></div>
    </aside>
  </div>;
}
