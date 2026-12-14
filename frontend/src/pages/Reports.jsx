
export default function Reports() {
  return (
    <div className="page-content">
      <div className="page-header">
        <div>
          <h1>Reports</h1>
          <p>Analyze incident trends and system performance.</p>
        </div>

        <button className="primary-btn">
          Export Report
        </button>
      </div>

      <div className="report-grid">
        <div className="panel">
          <h3>Incident Summary</h3>
          <p>Total incidents reported</p>
          <h2>128</h2>
          <span>Last 30 days</span>
        </div>

        <div className="panel">
          <h3>Resolution Rate</h3>
          <p>Incidents successfully resolved</p>
          <h2>92%</h2>
          <span>Last 30 days</span>
        </div>

        <div className="panel">
          <h3>Average Resolution Time</h3>
          <p>Mean time to resolve incidents</p>
          <h2>2.4 hrs</h2>
          <span>Last 30 days</span>
        </div>
      </div>

      <div className="panel">
        <h3>Incident Reports</h3>

        <table>
          <thead>
            <tr>
              <th>Report</th>
              <th>Period</th>
              <th>Incidents</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Weekly Incident Report</td>
              <td>Dec 08 - Dec 14</td>
              <td>32</td>
              <td>Completed</td>
            </tr>
            <tr>
              <td>Monthly Performance Report</td>
              <td>November 2026</td>
              <td>96</td>
              <td>Completed</td>
            </tr>
            <tr>
              <td>Infrastructure Report</td>
              <td>December 2026</td>
              <td>18</td>
              <td>In Progress</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
