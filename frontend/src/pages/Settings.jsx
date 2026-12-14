
import { useState } from "react";

export default function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [maintenanceAlerts, setMaintenanceAlerts] = useState(false);

  return (
    <div className="page-content">
      <div className="page-header">
        <div>
          <h1>Settings</h1>
          <p>Manage your account and incident platform preferences.</p>
        </div>
      </div>

      <div className="settings-layout">
        <section className="panel settings-panel">
          <h3>Profile Settings</h3>
          <p>Manage your personal information.</p>

          <div className="form-grid">
            <div className="form-field">
              <label>Full Name</label>
              <input type="text" defaultValue="Admin User" />
            </div>

            <div className="form-field">
              <label>Email Address</label>
              <input type="email" defaultValue="admin@example.com" />
            </div>

            <div className="form-field">
              <label>Role</label>
              <input type="text" defaultValue="System Administrator" disabled />
            </div>

            <div className="form-field">
              <label>Department</label>
              <input type="text" defaultValue="IT Operations" />
            </div>
          </div>

          <button className="primary-btn">Save Changes</button>
        </section>

        <section className="panel settings-panel">
          <h3>Notification Preferences</h3>
          <p>Choose which notifications you want to receive.</p>

          <div className="setting-option">
            <div>
              <strong>Push Notifications</strong>
              <p>Receive platform notifications.</p>
            </div>
            <input
              type="checkbox"
              checked={notifications}
              onChange={(e) => setNotifications(e.target.checked)}
            />
          </div>

          <div className="setting-option">
            <div>
              <strong>Email Alerts</strong>
              <p>Receive incident updates through email.</p>
            </div>
            <input
              type="checkbox"
              checked={emailAlerts}
              onChange={(e) => setEmailAlerts(e.target.checked)}
            />
          </div>

          <div className="setting-option">
            <div>
              <strong>Maintenance Alerts</strong>
              <p>Receive scheduled maintenance notifications.</p>
            </div>
            <input
              type="checkbox"
              checked={maintenanceAlerts}
              onChange={(e) => setMaintenanceAlerts(e.target.checked)}
            />
          </div>
        </section>

        <section className="panel settings-panel">
          <h3>Security</h3>
          <p>Manage your account security.</p>

          <div className="setting-option">
            <div>
              <strong>Two-Factor Authentication</strong>
              <p>Additional protection for your account.</p>
            </div>
            <span className="status-badge">Coming Soon</span>
          </div>

          <button className="secondary-btn">Change Password</button>
        </section>
      </div>
    </div>
  );
}
