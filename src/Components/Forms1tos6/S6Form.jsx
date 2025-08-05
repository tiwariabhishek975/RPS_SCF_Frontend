import { useState } from 'react';
import '../../styles/Forms1tos6CSS/S6Form.css';

const S6Form = ({ prev, next }) => {
  const [formData, setFormData] = useState({
    doYouHaveAnyCollateral: '',
    typeOfCollateral: '',
    ownerOfCollateral: '',
    estimatedMarketValue: '',
    collateralLocation: '',
    collateralDocumentation: '',
    creditScore: '',
    creditScoreImg: '',
    anyPastLoan: '',
    existingLoan: '',
    currentLoanObligation: '',
    ifYes: '',
    lenderName: '',
    loanAmount: '',
    emiAmount: '',
    outstandingBalance: '',
    loanEndDate: '',
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setFormData((prev) => ({ ...prev, [name]: URL.createObjectURL(files[0]) }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  return (
    <div className="form-section">
      <h3>Section 6: Collateral & Loan Information</h3>

      <form>
        <label>Do you have any collateral?</label>
        <select name="doYouHaveAnyCollateral" onChange={handleChange}>
          <option value="">Select</option>
          <option value="Yes">Yes</option>
          <option value="No">No</option>
        </select>

        <input type="text" name="typeOfCollateral" placeholder="Type of Collateral" onChange={handleChange} />
        <input type="text" name="ownerOfCollateral" placeholder="Owner of Collateral" onChange={handleChange} />
        <input type="text" name="estimatedMarketValue" placeholder="Estimated Market Value" onChange={handleChange} />
        <input type="text" name="collateralLocation" placeholder="Collateral Location" onChange={handleChange} />
        <input type="text" name="collateralDocumentation" placeholder="Collateral Documentation" onChange={handleChange} />
        <input type="text" name="creditScore" placeholder="Credit Score" onChange={handleChange} />

        <label>Upload Credit Score Image</label>
        <input type="file" name="creditScoreImg" accept="image/*" onChange={handleChange} />
        {formData.creditScoreImg && <img src={formData.creditScoreImg} alt="Credit Score" height="100" />}

        <label>Any Past Loan?</label>
        <select name="anyPastLoan" onChange={handleChange}>
          <option value="">Select</option>
          <option value="Yes">Yes</option>
          <option value="No">No</option>
        </select>

        <label>Any Existing Loan?</label>
        <select name="existingLoan" onChange={handleChange}>
          <option value="">Select</option>
          <option value="Yes">Yes</option>
          <option value="No">No</option>
        </select>

        <input type="text" name="currentLoanObligation" placeholder="Current Loan Obligation" onChange={handleChange} />
        <input type="text" name="ifYes" placeholder="If Yes, details" onChange={handleChange} />
        <input type="text" name="lenderName" placeholder="Lender Name" onChange={handleChange} />
        <input type="text" name="loanAmount" placeholder="Loan Amount" onChange={handleChange} />
        <input type="text" name="emiAmount" placeholder="EMI Amount" onChange={handleChange} />
        <input type="text" name="outstandingBalance" placeholder="Outstanding Balance" onChange={handleChange} />
        <input type="date" name="loanEndDate" placeholder="Loan End Date" onChange={handleChange} />

        <div className="form-actions">
          <button type="button" onClick={prev}>Previous</button>
          <button type="button" onClick={next}>Next</button>
        </div>
      </form>
    </div>
  );
};

export default S6Form;
