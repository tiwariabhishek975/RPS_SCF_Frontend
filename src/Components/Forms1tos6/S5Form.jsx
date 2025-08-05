import { useState } from 'react';
import '../../styles/Forms1tos6CSS/S5Form.css';

const S5Form = ({ next, prev, update }) => {
  const [formData, setFormData] = useState({
    topSuppliers: '',
    topBuyers: '',
    supplierName: '',
    supplierContactPerson: '',
    supplierPaymentTerms: '',
    supplierAnnualPurchaseValue: '',
    keyCustomer: '',
    customerName: '',
    customerContactPerson: '',
    customerPaymentTerms: '',
    customerAnnualPurchaseValue: '',
    monthlyInvoices: null,
  });

  const supplierOptions = ['Supplier A', 'Supplier B', 'Supplier C'];
  const buyerOptions = ['Buyer X', 'Buyer Y', 'Buyer Z'];

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setFormData((prev) => ({ ...prev, [name]: files[0] }));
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
      <h3>Section 5: Supply Chain Details</h3>
      <form>
        <label>Top Suppliers</label>
        <select name="topSuppliers" onChange={handleChange} value={formData.topSuppliers}>
          <option value="">Select Supplier</option>
          {supplierOptions.map((s, i) => (
            <option key={i} value={s}>{s}</option>
          ))}
        </select>

        <label>Top Buyers</label>
        <select name="topBuyers" onChange={handleChange} value={formData.topBuyers}>
          <option value="">Select Buyer</option>
          {buyerOptions.map((b, i) => (
            <option key={i} value={b}>{b}</option>
          ))}
        </select>

        <label>Supplier Name</label>
        <input type="text" name="supplierName" placeholder="Supplier Name" onChange={handleChange} />

        <label>Supplier Contact Person</label>
        <input type="text" name="supplierContactPerson" placeholder="Supplier Contact Person" onChange={handleChange} />

        <label>Supplier Payment Terms</label>
        <input type="text" name="supplierPaymentTerms" placeholder="e.g., Net 30" onChange={handleChange} />

        <label>Supplier Annual Purchase Value</label>
        <input type="text" name="supplierAnnualPurchaseValue" placeholder="Annual Purchase Value" onChange={handleChange} />

        <label>Key Customer</label>
        <input type="text" name="keyCustomer" placeholder="Key Customer" onChange={handleChange} />

        <label>Customer Name</label>
        <input type="text" name="customerName" placeholder="Customer Name" onChange={handleChange} />

        <label>Customer Contact Person</label>
        <input type="text" name="customerContactPerson" placeholder="Customer Contact Person" onChange={handleChange} />

        <label>Customer Payment Terms</label>
        <input type="text" name="customerPaymentTerms" placeholder="e.g., Net 45" onChange={handleChange} />

        <label>Customer Annual Purchase Value</label>
        <input type="text" name="customerAnnualPurchaseValue" placeholder="Annual Purchase Value" onChange={handleChange} />

        <label>Upload Monthly Invoices</label>
        <input type="file" name="monthlyInvoices" accept=".pdf,image/*" onChange={handleChange} />
        {formData.monthlyInvoices && (
          <p>Selected file: {formData.monthlyInvoices.name}</p>
        )}

        <div className="form-actions">
          <button onClick={handlePrev} className="nav-button">Previous</button>
          <button onClick={handleNext} className="nav-button">Next</button>
        </div>
      </form>
    </div>
  );
};

export default S5Form;
