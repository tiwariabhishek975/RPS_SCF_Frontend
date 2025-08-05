// src/Components/Dashboard/InvoiceApprovalPage.jsx
import '../../styles/Dashboard.css';

const InvoiceApprovalPage = () => {
  return (
    <div className="invoice-container">
      <div className="header">
        <button className="back-btn">←</button>
        <h3>Invoice Submission & Approval</h3>
        <img src="/profile.png" alt="user" className="profile-pic" />
      </div>

      {/* Cards */}
      <div className="invoice-card approved">
        <p>Approval Complete (By Supplier)</p>
        <p>Invoice #10234</p>
        <p>Status: Approved</p>
        <button>View Details</button>
        <button className="action-btn">Proceed to Financing Request</button>
      </div>

      <div className="invoice-card denied">
        <p>Approval Denied (By Financier)</p>
        <p>Invoice #10236</p>
        <p>Status: Rejected</p>
        <button>View Details</button>
        <button className="action-btn">Proceed to Financing Request</button>
      </div>

      <button className="create-btn">Create Invoice Application Form</button>
      <button className="submit-btn">Submit Another Invoice ➕</button>
      <button className="view-btn">View your Invoices</button>

      {/* Pending Card */}
      <div className="invoice-card pending">
        <p>Awaiting your Approval</p>
        <p>Invoice #10235</p>
        <p>Status: Pending</p>
        <button className="review-btn">Review Now</button>
      </div>

      <div className="approve-reject">
        <button className="approve">Approve</button>
        <button className="reject">Reject</button>
      </div>

      <div className="bottom-viewer-bar">You are a viewer</div>
    </div>
  );
};

export default InvoiceApprovalPage;
