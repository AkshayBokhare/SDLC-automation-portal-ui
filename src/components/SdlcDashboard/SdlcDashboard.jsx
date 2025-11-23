import "./SdlcDashboard.css";

const SdlcDashboard = () => {
  return (
    <div className="sdlc-container">
      {/* Header */}
      <header className="sdlc-header">
        <div>
          <h2>SDLC Platform</h2>
          <p>Unified software development lifecycle management</p>
        </div>
        <span className="status-pill">● System Operational</span>
      </header>

      {/* Quick Actions Section */}
      <section className="quick-actions">
        <h3>Quick Actions</h3>

        <div className="card-grid">
          {/* Business Analyst Card */}
          <div className="action-card">
            <div className="icon-box blue">
              <span>📄</span>
            </div>

            <h4>Business Analyst</h4>
            <p>Manage requirements and project tickets</p>

            <div className="stats-row">
              <div className="stat">
                <label>ACTIVE TICKETS</label>
                <span>24 ⬈</span>
              </div>
              <div className="stat">
                <label>RESOLVED</label>
                <span>156 ⬊</span>
              </div>
            </div>

            <button className="primary-btn blue">Generate Ticket →</button>
          </div>

          {/* Developer Card */}
          <div className="action-card">
            <div className="icon-box purple">
              <span>💻</span>
            </div>

            <h4>Developer</h4>
            <p>Access repositories and code generation</p>

            <div className="stats-row">
              <div className="stat">
                <label>COMMITS TODAY</label>
                <span>42 ⬈</span>
              </div>
              <div className="stat">
                <label>ACTIVE PRS</label>
                <span>8</span>
              </div>
            </div>

            <button className="primary-btn purple">Generate Code →</button>
          </div>

          {/* QA Card */}
          <div className="action-card">
            <div className="icon-box green">
              <span>🧪</span>
            </div>

            <h4>Quality Analyst</h4>
            <p>Automated testing and quality assurance</p>

            <div className="stats-row">
              <div className="stat">
                <label>TEST COVERAGE</label>
                <span>85% ⬈</span>
              </div>
              <div className="stat">
                <label>PASS RATE</label>
                <span>96%</span>
              </div>
            </div>

            <button className="primary-btn green">Generate Test Cases →</button>
          </div>
        </div>
      </section>

      {/* Analytics Section */}
      <section className="analytics">
        <h3>Analytics & Reporting</h3>

        <div className="card-grid analytics-grid">
          {/* Ticket Resolution */}
          <div className="analytics-card">
            <div className="analytics-header blue">
              <span>🎟️ Ticket Resolution</span>
              <span className="tag increase">+12%</span>
            </div>
            <div className="chart-placeholder">
              <img
                src="https://via.placeholder.com/300x180?text=Bar+Chart"
                alt="chart"
              />
            </div>
          </div>

          {/* Weekly Code Commits */}
          <div className="analytics-card">
            <div className="analytics-header purple">
              <span>🧩 Code Commits</span>
              <span className="tag">190</span>
            </div>
            <div className="chart-placeholder">
              <img
                src="https://via.placeholder.com/300x180?text=Line+Chart"
                alt="chart"
              />
            </div>
          </div>

          {/* Test Coverage */}
          <div className="analytics-card">
            <div className="analytics-header green">
              <span>📊 Test Coverage</span>
              <span className="tag success">85.4%</span>
            </div>
            <div className="chart-placeholder">
              <img
                src="https://via.placeholder.com/300x180?text=Donut+Chart"
                alt="chart"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SdlcDashboard;
