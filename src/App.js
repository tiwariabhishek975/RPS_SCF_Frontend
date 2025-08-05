import { useState } from 'react';
import { Navigate, Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import './App.css';
import ApplicationForm from './Components/Forms1tos6/ApplicationForm'; // ✅ Import
import BuyerRegistration from './Components/LoginSignup/BuyerRegistration';
import InvoiceApplicationForm from './Components/LoginSignup/InvoiceApplicationForm';
import InvoiceApprovalPage from './Components/LoginSignup/InvoiceApprovalPage';
import LaunchScreen from './Components/LoginSignup/LaunchScreen';
import LoginSignup from './Components/LoginSignup/LoginSignup';
import Logout from './Components/LoginSignup/Logout';


function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <Router>
      <Routes>
         {/* Login Route */}
        <Route
          path="/"
          element={!isLoggedIn ? <LoginSignup onLogin={handleLogin} /> : <Navigate to="/logout" />}
        />
         {/* Logout Route */}
        <Route path="/logout" element={isLoggedIn ? <Logout onLogout={handleLogout} /> : <Navigate to="/" />}/>
        <Route path="/buyer-registration" element={<BuyerRegistration />} />
        {/* Optional Launch Screen */}
        <Route path="/launch" element={<LaunchScreen />} />
        <Route path="/scf-create-invoice-application" element={<InvoiceApplicationForm />} />
        <Route path="/invoice-approval" element={<InvoiceApprovalPage />} />
        <Route path="/scf-application" element={<ApplicationForm />} />
      </Routes>
    </Router>
  );
}

export default App;