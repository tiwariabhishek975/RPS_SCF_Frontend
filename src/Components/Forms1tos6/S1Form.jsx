import { useEffect, useState } from 'react';


const S1Form = ({ data, update, next }) => {
  const [local, setLocal] = useState({

   invoiceNumber: '', firstName: '', lastName: '', phoneNo: '', emailId: '', alternateEmailId: '', alternatePhoneNo: '',
    gender: '', dob: '', currentAddress: '', permanentAddress: '', city: '', state: ''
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

  return (
    <div>
      
      <div className="form-section">
        <h3>Section 1: Personal Details</h3>
         <input name="invoiceNumber" value={local.invoiceNumber} onChange={handleChange} placeholder="Invoice Number" />
        <input name="firstName" value={local.firstName} onChange={handleChange} placeholder="First Name" />
        <input name="lastName" value={local.lastName} onChange={handleChange} placeholder="Last Name" />
        <input name="phoneNo" value={local.phoneNo} onChange={handleChange} placeholder="Phone Number" />
        <input name="emailId" value={local.emailId} onChange={handleChange} placeholder="Email" />
        <input name="alternateEmailId" value={local.alternateEmailId} onChange={handleChange} placeholder="Alternate Email" />
        <input name="alternatePhoneNo" value={local.alternatePhoneNo} onChange={handleChange} placeholder="Alternate Phone" />
        <input name="gender" value={local.gender} onChange={handleChange} placeholder="Gender" />
        <input type="date" name="dob" value={local.dob} onChange={handleChange} />
        <input name="currentAddress" value={local.currentAddress} onChange={handleChange} placeholder="Current Address" />
        <input name="permanentAddress" value={local.permanentAddress} onChange={handleChange} placeholder="Permanent Address" />
        <input name="city" value={local.city} onChange={handleChange} placeholder="City" />
        <input name="state" value={local.state} onChange={handleChange} placeholder="State" />
      </div>
      <div className="form-actions-s1">
        <button onClick={handleNext}>Next</button>
      </div>
    </div>
    
  );
};

export default S1Form;
