import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerBuyer } from '../../services/api';
import '../../styles/BuyerRegistration.css';
import '../../styles/LoginSignup.css';
const BuyerRegistration = () => {
  const [formData, setFormData] = useState({
    firstname: '', fullName: '', emailAddress: '', phoneNumber: '',
    companyName: '', profilePicture: '', accountStatus: 'Active',
    smsNotifications: true, preferredLanguage: 'EN', roleName: 'Merchant',
    accessLevels: 'Full Access', orgName: '', orgGstNumber: '',
    orgAddress: '', noOfEmployee: '',
    orgRoleName: 'Supplier', orgRoleType: 'Primary',
    orgType: 'Private', propName: '', propMobile: '', propEmail: '',
    propAadharNo: '', propAadharPhoto: '', propPanNo: '',
    propPanImg: '', propAddress: '', propCurrAddress: '', propDOB: ''
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const val = type === 'checkbox' ? checked : value;
    setFormData(prev => ({ ...prev, [name]: val }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await registerBuyer(formData);
console.log("Registration Response:", response);

      alert('Registration successful!');
      navigate('/');
    } catch (error) {
      alert('Registration failed.');
    }
  };


  // Convert file to base64
const handleImageUpload = (event, fieldName) => {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.readAsDataURL(file);

  reader.onloadend = () => {
    setFormData((prev) => ({
      ...prev,
      [fieldName]: reader.result, // base64 string
    }));
  };

  reader.onerror = () => {
    console.error("Error reading file");
    alert("Failed to read file. Please try again.");
  };
};


  return (
    <div className="container">
      <div className="header">
        <div className="text">Buyer Registration</div>
        <div className="underline"></div>
      </div>
      <form onSubmit={handleSubmit} className="inputs">
        <input name="firstname" placeholder="First Name" onChange={handleChange} required />
        <input name="fullName" placeholder="Full Name" onChange={handleChange} required />
        <input name="emailAddress" placeholder="Email" onChange={handleChange} required />
        <input name="phoneNumber" placeholder="Phone" onChange={handleChange} required />
        <input name="companyName" placeholder="Company" onChange={handleChange} />
        <input name="orgName" placeholder="Org Name" onChange={handleChange} />
        <input name="orgGstNumber" placeholder="GST No" onChange={handleChange} />
        <input name="orgAddress" placeholder="Org Address" onChange={handleChange} />
        <input name="noOfEmployee" placeholder="No. of Employees" onChange={handleChange} />
        <input name="propName" placeholder="Proprietor Name" onChange={handleChange} />
        <input name="propMobile" placeholder="Prop. Mobile" onChange={handleChange} />
        <input name="propEmail" placeholder="Prop. Email" onChange={handleChange} />
        <input name="propAadharNo" placeholder="Aadhar No" onChange={handleChange} />
        <input name="propPanNo" placeholder="PAN No" onChange={handleChange} />
        <input name="propAddress" placeholder="Permanent Address" onChange={handleChange} />
        <input name="propCurrAddress" placeholder="Current Address" onChange={handleChange} />
        <input name="propDOB" type="date" placeholder="DOB" onChange={handleChange} />

        {/* Profile Picture Upload Option */}
        {/* Upload Profile Picture */}
<label>Upload Profile Picture</label>
<input
  type="file"
  accept="image/*"
  onChange={(e) => handleImageUpload(e, 'profilePicture')}
/>

{/* Upload PAN Image */}
<label>Upload PAN Image</label>
<input
  type="file"
  accept="image/*"
  onChange={(e) => handleImageUpload(e, 'propPanImg')}
/>

{/* Upload Aadhar Image */}
<label>Upload Aadhar Image</label>
<input
  type="file"
  accept="image/*"
  onChange={(e) => handleImageUpload(e, 'propAadharPhoto')}
/>


        <div className="submit-container">
          <button type="submit" className="submit">Register</button>
        </div>
      </form>
    </div>
  );
};

export default BuyerRegistration;

