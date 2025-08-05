import { useState } from 'react';
import '../../styles/Forms1tos6CSS/S3Form.css';

const S3Form = ({ next, prev, update }) => {
  const [formData, setFormData] = useState({
    fullNameProprietor: '',
    designation: '',
    proprietorDob: '',
    proprietorGender: '',
    nationality: '',
    maritalStatus: '',
    contactNo: '',
    proprietorEmailId: '',
    residentialAdd: '',
    aadharNo: '',
    panNo: '',
    passportNo: '',
    yearsOfExperienceInCompany: '',
    previousCompany: '',
    percentageOfOwnershipInCompany: '',
    aadharImg: null,
    panImg: null,
    passportImg: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files && files.length > 0) {
      setFormData((prev) => ({ ...prev, [name]: files[0] }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleNext = (e) => {
    e.preventDefault();
    update(formData); // send data to parent
    next(); // move to next step
  };

  const handlePrev = (e) => {
    e.preventDefault();
    update(formData);
    prev(); // go to previous step
  };

  return (
    <div className="form-section">
      <h3>Section 3: Proprietor Details</h3>
      <form>
        <input type="text" name="fullNameProprietor" placeholder="Full Name" onChange={handleChange} />
        <input type="text" name="designation" placeholder="Designation" onChange={handleChange} />
        <input type="date" name="proprietorDob" onChange={handleChange} />

        <select name="proprietorGender" onChange={handleChange}>
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>

        <input type="text" name="nationality" placeholder="Nationality" onChange={handleChange} />
        <input type="text" name="maritalStatus" placeholder="Marital Status" onChange={handleChange} />
        <input type="text" name="contactNo" placeholder="Contact Number" onChange={handleChange} />
        <input type="email" name="proprietorEmailId" placeholder="Email ID" onChange={handleChange} />
        <input type="text" name="residentialAdd" placeholder="Residential Address" onChange={handleChange} />

        {/* Aadhar Details */}
        <input type="text" name="aadharNo" placeholder="Aadhar Number" onChange={handleChange} />
        <label>Aadhar Image:</label>
        <input type="file" name="aadharImg" accept="image/*" onChange={handleChange} />
        {formData.aadharImg && <p>Selected File: {formData.aadharImg.name}</p>}

        {/* PAN Details */}
        <input type="text" name="panNo" placeholder="PAN Number" onChange={handleChange} />
        <label>PAN Image:</label>
        <input type="file" name="panImg" accept="image/*" onChange={handleChange} />
        {formData.panImg && <p>Selected File: {formData.panImg.name}</p>}

        {/* Passport Details */}
        <input type="text" name="passportNo" placeholder="Passport Number" onChange={handleChange} />
        <label>Passport Image:</label>
        <input type="file" name="passportImg" accept="image/*" onChange={handleChange} />
        {formData.passportImg && <p>Selected File: {formData.passportImg.name}</p>}

        {/* Experience */}
        <input type="text" name="yearsOfExperienceInCompany" placeholder="Years of Experience" onChange={handleChange} />
        <input type="text" name="previousCompany" placeholder="Previous Company" onChange={handleChange} />
        <input type="text" name="percentageOfOwnershipInCompany" placeholder="Ownership %" onChange={handleChange} />

        <div className="form-actions">
          <button onClick={handlePrev}>Previous</button>
          <button onClick={handleNext}>Next</button>
        </div>
      </form>
    </div>
  );
};

export default S3Form;
