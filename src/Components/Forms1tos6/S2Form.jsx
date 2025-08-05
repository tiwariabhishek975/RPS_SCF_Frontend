import { useEffect, useState } from 'react';

const S2Form = ({ data, update, next, prev }) => {
  const [local, setLocal] = useState({
    companyName: '',
    businessRegNumber: '',
    businessType: '',
    dateOfIncorporation: '',
    annualTurnover: '',
    businessRegisteredAddress: '',
    businessOperationalAddress: '',
    companyCity: '',
    companyState: '',
    entityConsumptionType: '',
    taxIdentificationNumber: '',
    businessContactPerson: '',
    businessContactPersonMobNo: '',
    keyBusinessPartner: '',
    noOfYearsMonthInBusiness: '',
    businessWebsite: ''
  });

  useEffect(() => {
    setLocal(data);
  }, [data]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLocal((prev) => ({ ...prev, [name]: value }));
  };

  const handleNext = () => {
    update(local);
    next();
  };

  const handlePrev = () => {
    update(local);
    prev();
  };

  return (
    <div>
      <div className="form-section">
        <h3>Section 2: Business Information</h3>
        <input name="companyName" placeholder="Company Name" value={local.companyName} onChange={handleChange} />
        <input name="businessRegNumber" placeholder="Business Reg Number" value={local.businessRegNumber} onChange={handleChange} />
        <input name="businessType" placeholder="Business Type" value={local.businessType} onChange={handleChange} />
        <input type="date" name="dateOfIncorporation" value={local.dateOfIncorporation} onChange={handleChange} />
        <input name="annualTurnover" placeholder="Annual Turnover" value={local.annualTurnover} onChange={handleChange} />
        <input name="businessRegisteredAddress" placeholder="Registered Address" value={local.businessRegisteredAddress} onChange={handleChange} />
        <input name="businessOperationalAddress" placeholder="Operational Address" value={local.businessOperationalAddress} onChange={handleChange} />
        <input name="companyCity" placeholder="City" value={local.companyCity} onChange={handleChange} />
        <input name="companyState" placeholder="State" value={local.companyState} onChange={handleChange} />
        <input name="entityConsumptionType" placeholder="Entity Type" value={local.entityConsumptionType} onChange={handleChange} />
        <input name="taxIdentificationNumber" placeholder="Tax ID" value={local.taxIdentificationNumber} onChange={handleChange} />
        <input name="businessContactPerson" placeholder="Contact Person" value={local.businessContactPerson} onChange={handleChange} />
        <input name="businessContactPersonMobNo" placeholder="Mobile" value={local.businessContactPersonMobNo} onChange={handleChange} />
        <input name="keyBusinessPartner" placeholder="Key Partner" value={local.keyBusinessPartner} onChange={handleChange} />
        <input name="noOfYearsMonthInBusiness" placeholder="Years in Business" value={local.noOfYearsMonthInBusiness} onChange={handleChange} />
        <input name="businessWebsite" placeholder="Website" value={local.businessWebsite} onChange={handleChange} />
      </div>

      <div className="form-actions">
        <button onClick={handlePrev}>Previous</button>
        <button onClick={handleNext}>Next</button>
      </div>
    </div>
  );
};

export default S2Form;
