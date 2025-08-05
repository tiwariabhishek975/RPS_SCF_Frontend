import { useState } from 'react';
import '../../styles/Forms1tos6CSS/S7Form.css';

const S7Form = ({ prev }) => {
  const [acknowledged, setAcknowledged] = useState(false);

  const handleAcknowledge = () => {
    setAcknowledged(!acknowledged);
  };

  const handleSubmit = () => {
    if (acknowledged) {
      alert("Application submitted successfully!");
      // You can call your API here
    } else {
      alert("Please acknowledge before submitting.");
    }
  };

  return (
    <div className="form-section">
      <h3>Section 7: Final Acknowledgment</h3>
      <p className="ack-text">
        I hereby acknowledge that all the information provided in the application is true and correct to the best of my knowledge.
        I understand that providing false information may result in disqualification from consideration and legal consequences.
      </p>

      <div className="acknowledge-section">
        <label className="checkbox-label">
          <input type="checkbox" checked={acknowledged} onChange={handleAcknowledge} />
          &nbsp; Yes, I Acknowledge
        </label>
      </div>

      <div className="form-actions">
        <button type="button" onClick={prev} className="back-btn">Previous</button>
        <button type="button" className="submit-btn" onClick={handleSubmit} disabled={!acknowledged}>
          Submit Application
        </button>
      </div>
    </div>
  );
};

export default S7Form;
