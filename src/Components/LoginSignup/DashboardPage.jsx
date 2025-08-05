// src/Components/Dashboard/DashboardPage.jsx
import { FiBell } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import '../../styles/Dashboard.css';

const DashboardPage = () => {
  const navigate = useNavigate();

  return (
    <div className="dashboard-container">
      <div className="top-bar">
        <div className="greeting">Hello Charles!</div>
        <FiBell className="icon" />
      </div>

      <input className="search-bar" placeholder="Search" />

      <div className="loan-section">
        <div className="loan-card">
          <h3>Loan</h3>
          <button className="loan-button">Try now</button>
          <img src="/clock.png" alt="clock" />
        </div>
      </div>

      <div className="services-header">
        <h4>Services</h4>
        <span onClick={() => alert("Show all services")}>View all</span>
      </div>

      <div className="services-grid">
        <div className="service-item">📄<p>Invoices</p></div>
        <div className="service-item">💰<p>Financing Requests</p></div>
        <div className="service-item">💳<p>Repayment</p></div>
        <div className="service-item">📊<p>Reports</p></div>
      </div>

      <div className="bottom-nav">
        <span>🏠 Dashboard</span>
        <span onClick={() => navigate('/invoice-approval')}>🧾 Submit Invoice</span>
        <span>💼 Financing</span>
        <span>✅ Approval</span>
      </div>
    </div>
  );
};

export default DashboardPage;
