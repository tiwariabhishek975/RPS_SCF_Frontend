import { useState } from 'react';
import '../../styles/Forms1tos6CSS/ApplicationForm.css';
import S1Form from './S1Form';
import S2Form from './S2Form';
import S3Form from './S3Form';
import S4Form from './S4Form';
import S5Form from './S5Form';
import S6Form from './S6Form';
import S7Form from './S7Form';


const ApplicationForm = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    
    // S1
    invoiceNumber: "", firstName: "", lastName: "", phoneNo: "", emailId: "", alternateEmailId: "", alternatePhoneNo: "", gender: "", dob: "", currentAddress: "", permanentAddress: "", city: "", state: "",
    // S2
    companyName: "", businessRegNumber: "", businessType: "", dateOfIncorporation: "", annualTurnover: "", businessRegisteredAddress: "", businessOperationalAddress: "", companyCity: "", companyState: "", entityConsumptionType: "", taxIdentificationNumber: "", businessContactPerson: "", businessContactPersonMobNo: "", keyBusinessPartner: "", noOfYearsMonthInBusiness: "", businessWebsite: "",
    // S3
    fullNameProprietor: "", designation: "", proprietorDob: "", proprietorGender: "", nationality: "", maritalStatus: "", contactNo: "", proprietorEmailId: "", residentialAdd: "", aadharNo: "", aadharImg: "", panNo: "", panImg: "", passportNo: "", passportImg: "", yearsOfExperienceInCompany: "", previousCompany: "", percentageOfOwnershipInCompany: "",
    // S4
    businessAccountName: "", businessAccountNumber: "", businessAccountIFSC: "", panEntity: "", loanAmountRequired: "", purposeOfLoan: "", preferredLoanTenure: "", existingLoanDetails: "", sixMonthBankStatement: "", financialStatement: "", businessRegCertificate: "", gstCertificate: "", kycDocuments: "", auditedBalanceSheet: "", incomeTaxReturn: "", companyRegCertificate: "",
    // S5
    topSuppliers: "", topBuyers: "", supplierName: "", supplierContactPerson: "", supplierPaymentTerms: "", supplierAnnualPurchaseValue: "", keyCustomer: "", customerName: "", customerContactPerson: "", customerPaymentTerms: "", customerAnnualPurchaseValue: "", monthlyInvoices: "",
    // S6
    doYouHaveAnyCollateral: "", typeOfCollateral: "", ownerOfCollateral: "", estimatedMarketValue: "", collateralLocation: "", collateralDocumentation: "", creditScore: "", creditScoreImg: "", anyPastLoan: "", existingLoan: "", currentLoanObligation: "", ifYes: "", lenderName: "", loanAmount: "", emiAmount: "", outstandingBalance: "", loanEndDate: "",
  });

  const updateFormData = (newData) => {
    setFormData((prev) => ({ ...prev, ...newData }));
  };

  const nextStep = () => setStep((prev) => Math.min(prev + 1, 7));
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

  const renderStep = () => {
    switch (step) {
      case 1: return <S1Form data={formData} update={updateFormData} next={nextStep} />;
      case 2: return <S2Form data={formData} update={updateFormData} next={nextStep} prev={prevStep} />;
      case 3: return <S3Form data={formData} update={updateFormData} next={nextStep} prev={prevStep} />;
      case 4: return <S4Form data={formData} update={updateFormData} next={nextStep} prev={prevStep} />;
      case 5: return <S5Form data={formData} update={updateFormData} next={nextStep} prev={prevStep} />;
      case 6: return <S6Form data={formData} update={updateFormData} next={nextStep} prev={prevStep} />;
      case 7: return <S7Form data={formData} update={updateFormData} prev={prevStep} />;
      default: return null;
    }
  };

  return (
    <div className="app-form-container">
      <h2>Loan Application - Step {step} of 7</h2>
      {renderStep()}
    </div>
  );
};

export default ApplicationForm;
