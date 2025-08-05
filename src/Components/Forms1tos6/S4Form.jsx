import { useState } from 'react';
import '../../styles/Forms1tos6CSS/S4Form.css';

const S4Form = ({ next, prev, update }) => {
  const [formData, setFormData] = useState({
    businessAccountName: '',
    businessAccountNumber: '',
    businessAccountIFSC: '',
    panEntity: '',
    loanAmountRequired: '',
    purposeOfLoan: '',
    preferredLoanTenure: '',
    existingLoanDetails: '',
    sixMonthBankStatement: null,
    financialStatement: null,
    businessRegCertificate: null,
    gstCertificate: null,
    kycDocuments: null,
    auditedBalanceSheet: null,
    incomeTaxReturn: null,
    companyRegCertificate: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      const file = files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({ ...prev, [name]: reader.result }));
      };
      reader.readAsDataURL(file);
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleNext = (e) => {
    e.preventDefault();
    update(formData);
    next();
  };

  const handlePrev = (e) => {
    e.preventDefault();
    update(formData);
    prev();
  };

  return (
    <div className="form-section">
      <h3>Section 4: Business Finance Details</h3>
      <form>

        <input type="text" name="businessAccountName" placeholder="Business Account Name" onChange={handleChange} />
        <input type="text" name="businessAccountNumber" placeholder="Account Number" onChange={handleChange} />
        <input type="text" name="businessAccountIFSC" placeholder="IFSC Code" onChange={handleChange} />
        <input type="text" name="panEntity" placeholder="Entity PAN Number" onChange={handleChange} />
        <input type="text" name="loanAmountRequired" placeholder="Loan Amount Required" onChange={handleChange} />
        <input type="text" name="purposeOfLoan" placeholder="Purpose of Loan" onChange={handleChange} />
        <input type="text" name="preferredLoanTenure" placeholder="Preferred Loan Tenure" onChange={handleChange} />
        <textarea name="existingLoanDetails" placeholder="Existing Loan Details" onChange={handleChange}></textarea>

        <div className="upload-group">
          <label>6 Month Bank Statement (PDF):</label>
          <input type="file" name="sixMonthBankStatement" accept="application/pdf" onChange={handleChange} />
        </div>

        <div className="upload-group">
          <label>Financial Statement:</label>
          <input type="file" name="financialStatement" accept="application/pdf" onChange={handleChange} />
        </div>

        <div className="upload-group">
          <label>Business Registration Certificate:</label>
          <input type="file" name="businessRegCertificate" accept="application/pdf" onChange={handleChange} />
        </div>

        <div className="upload-group">
          <label>GST Certificate:</label>
          <input type="file" name="gstCertificate" accept="application/pdf" onChange={handleChange} />
        </div>

        <div className="upload-group">
          <label>KYC Documents:</label>
          <input type="file" name="kycDocuments" accept="application/pdf" onChange={handleChange} />
        </div>

        <div className="upload-group">
          <label>Audited Balance Sheet:</label>
          <input type="file" name="auditedBalanceSheet" accept="application/pdf" onChange={handleChange} />
        </div>

        <div className="upload-group">
          <label>Income Tax Return:</label>
          <input type="file" name="incomeTaxReturn" accept="application/pdf" onChange={handleChange} />
        </div>

        <div className="upload-group">
          <label>Company Registration Certificate:</label>
          <input type="file" name="companyRegCertificate" accept="application/pdf" onChange={handleChange} />
        </div>

        <div className="form-actions">
          <button onClick={handlePrev}>Previous</button>
          <button onClick={handleNext}>Next</button>
        </div>
      </form>
    </div>
  );
};

export default S4Form;
