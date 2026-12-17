import { useState } from "react";
import { useState, useEffect } from "react";
import { Settings as Gear, Bell, Plug, Shield, Palette, Save } from "lucide-react";
const sections=[["General",Gear],["Notifications",Bell],["Integrations",Plug],["Security",Shield],["Appearance",Palette]];
export default function Settings(){
 const [active,setActive]=useState("General");
 const [saved,setSaved]=useState(false);
 return <div className="settings-layout">
  <aside className="panel settings-menu">{sections.map(([name,Icon])=><button key={name} className={active===name?"chosen":""} onClick={()=>{setActive(name);setSaved(false)}}><Icon size={15}/>{name}</button>)}</aside>
  <section className="panel settings-form"><div className="panel-title"><h3>{active} Settings</h3><button className="primary-btn" onClick={()=>setSaved(true)}><Save size={14}/> Save Changes</button></div>
   {active==="General" ? <><label>Organization Name<input defaultValue="Cloud Incident Manager"/></label><label>Timezone<select defaultValue="(UTC) Coordinated Universal Time"><option>(UTC) Coordinated Universal Time</option><option>Asia/Kolkata</option><option>America/New_York</option></select></label><label>Language<select defaultValue="English"><option>English</option><option>Hindi</option></select></label></> :
   active==="Notifications" ? <><label className="toggle-row">Email notifications<input type="checkbox" defaultChecked/></label><label className="toggle-row">Critical incident alerts<input type="checkbox" defaultChecked/></label><label className="toggle-row">Daily summary<input type="checkbox"/></label></> :
   active==="Integrations" ? <><label>Monitoring provider<select><option>AWS CloudWatch</option><option>Prometheus</option></select></label><label>Webhook URL<input placeholder="https://your-webhook.example"/></label></> :
   active==="Security" ? <><label>Session timeout<select><option>30 minutes</option><option>1 hour</option><option>4 hours</option></select></label><label className="toggle-row">Require multi-factor authentication<input type="checkbox" defaultChecked/></label></> :
   <><label>Theme<select><option>Light</option><option>Dark</option><option>System default</option></select></label><label>Accent color<select><option>Blue</option><option>Purple</option><option>Green</option></select></label></>}
   {saved && <p className="saved-message">✓ Settings saved locally for this demo.</p>}
  </section>
 </div>;
}
