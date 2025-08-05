import { useState } from 'react';
import '../../styles/InvoiceApplicationForm.css';

const InvoiceApplicationForm = () => {
  const [formData, setFormData] = useState({
    companyName: '',
    supplierName: '',
    supplierId: '',
    buyerName: '',
    invoiceNumber: '',
    invoiceDate: '',
    invoiceDueDate: '',
    invoiceAmount: '',
    descriptionGoodsServices: '',
    purchaseOrder: '',
    paymentTerms: '',
    discountOffered: '',
    financingAmountRequired: '',
    bankName: '',
    accountHolderName: '',
    accountNumber: '',
    swiftIfscCode: '',
    authorizedRepName: '',
    applicantName: '',
    todayDate: '',
    documents: null
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Submitted:', formData);
    alert('Invoice submitted successfully!');
  };

  return (
    <div className="invoice-form-container">
      <h2>Invoice Application Form</h2>
      <form onSubmit={handleSubmit} className="form-grid">

        {/* Left Column */}
        <div className="form-column">
          <div className="form-group"><label>Company Name</label><input name="companyName" value={formData.companyName} onChange={handleChange} required /></div>
          <div className="form-group"><label>Supplier Name</label><input name="supplierName" value={formData.supplierName} onChange={handleChange} required /></div>
          <div className="form-group"><label>Supplier ID</label><input name="supplierId" value={formData.supplierId} onChange={handleChange} /></div>
          <div className="form-group"><label>Buyer Name</label><input name="buyerName" value={formData.buyerName} onChange={handleChange} /></div>
          <div className="form-group"><label>Invoice Number</label><input name="invoiceNumber" value={formData.invoiceNumber} onChange={handleChange} /></div>
          <div className="form-group"><label>Invoice Date</label><input type="date" name="invoiceDate" value={formData.invoiceDate} onChange={handleChange} /></div>
          <div className="form-group"><label>Invoice Due Date</label><input type="date" name="invoiceDueDate" value={formData.invoiceDueDate} onChange={handleChange} /></div>
        </div>

        {/* Right Column */}
        <div className="form-column">
          <div className="form-group"><label>Invoice Amount (in INR)</label><input name="invoiceAmount" value={formData.invoiceAmount} onChange={handleChange} required /></div>
          <div className="form-group"><label>Goods/Services Description</label><input name="descriptionGoodsServices" value={formData.descriptionGoodsServices} onChange={handleChange} /></div>
          <div className="form-group"><label>Purchase Order Number</label><input name="purchaseOrder" value={formData.purchaseOrder} onChange={handleChange} /></div>
          <div className="form-group"><label>Payment Terms</label><input name="paymentTerms" value={formData.paymentTerms} onChange={handleChange} /></div>
          <div className="form-group"><label>Discount Offered</label><input name="discountOffered" value={formData.discountOffered} onChange={handleChange} /></div>
          <div className="form-group"><label>Financing Amount Requested</label><input name="financingAmountRequired" value={formData.financingAmountRequired} onChange={handleChange} /></div>
        </div>

        {/* Bank Details */}
        <div className="form-group full-width"><h4>Bank Details</h4></div>
        <div className="form-column">
          <div className="form-group"><label>Bank Name</label><input name="bankName" value={formData.bankName} onChange={handleChange} /></div>
          <div className="form-group"><label>Account Holder Name</label><input name="accountHolderName" value={formData.accountHolderName} onChange={handleChange} /></div>
          <div className="form-group"><label>Account Number</label><input name="accountNumber" value={formData.accountNumber} onChange={handleChange} /></div>
          <div className="form-group"><label>SWIFT/IFSC Code</label><input name="swiftIfscCode" value={formData.swiftIfscCode} onChange={handleChange} /></div>
        </div>

        {/* File Upload */}
        <div className="form-group full-width">
          <label>Supporting Documents</label>
          <input type="file" name="documents" onChange={handleChange} />
        </div>

 {/* Declaration */}
<div className="form-group full-width">
  <label>Declaration</label>
  <textarea
    name="declarationText"
    value={formData.declarationText || `I, ${formData.authorizedRepName}, certify that the above information is accurate and that the goods/services described have been delivered/provided as per the agreement.`}
    onChange={handleChange}
  />

  <div className="yes-no-buttons">
    <label>Do you agree with the declaration?</label>
    <div className="btn-group">
      <button
        type="button"
        className={`choice-btn ${formData.declarationAgreed === 'yes' ? 'active' : ''}`}
        onClick={() => setFormData(prev => ({ ...prev, declarationAgreed: 'yes' }))}
      >
        Yes
      </button>
      <button
        type="button"
        className={`choice-btn ${formData.declarationAgreed === 'no' ? 'active' : ''}`}
        onClick={() => setFormData(prev => ({ ...prev, declarationAgreed: 'no' }))}
      >
        No
      </button>
    </div>
  </div>
</div>



        <div className="form-column">
          <div className="form-group"><label>Authorized Rep Name</label><input name="authorizedRepName" value={formData.authorizedRepName} onChange={handleChange} /></div>
          <div className="form-group"><label>Applicant Name</label><input name="applicantName" value={formData.applicantName} onChange={handleChange} /></div>
          <div className="form-group"><label>Date</label><input type="date" name="todayDate" value={formData.todayDate} onChange={handleChange} /></div>
        </div>

        <div className="form-group full-width">
          <button type="submit" className="submit-btn">Submit Invoice</button>
        </div>
      </form>
    </div>
  );
};

export default InvoiceApplicationForm;
