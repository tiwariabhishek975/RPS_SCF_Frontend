import { useEffect, useState } from 'react';
import { FaCheckCircle, FaExclamationCircle, FaSyncAlt } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { loginUser } from '../../services/api';
import '../../styles/LoginSignup.css';
import password_icon from '../Assets/password.png';
import phone_icon from '../Assets/phone.png';

const LoginSignup = ({ onLogin }) => {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [captcha, setCaptcha] = useState('');
  const [captchaInput, setCaptchaInput] = useState('');
  const [captchaError, setCaptchaError] = useState(false);
  const [loginSuccess, setLoginSuccess] = useState(false); // For success message
  const [loginError, setLoginError] = useState(false); // For error message
  const navigate = useNavigate();

  const generateCaptcha = () => {
    const characters = '0123456789';
    let result = '';
    for (let i = 0; i < 4; i++) {
      result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    setCaptcha(result);
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  const handleLogin = async () => {
    if (!phone || !password) {
      alert('Please enter both phone number and password.');
      return;
    }

    if (captcha !== captchaInput) {
      setCaptchaError(true);
      generateCaptcha();
      return;
    }

    setCaptchaError(false);

    const loginData = {
      phone_no: phone,
      password: password,
      captcha: captchaInput,
      ipaddr: '127.0.0.1',
    };

    try {
      const response = await loginUser(loginData);
      setLoginSuccess(true); // Show success message
      setLoginError(false); // Hide error message
      alert('Login successful: ' + JSON.stringify(response));
      onLogin(); // Notify the parent component
      navigate('/logout'); // Redirect to the Logout page
    } catch (error) {
      setLoginError(true); // Show error message
      setLoginSuccess(false); // Hide success message
      if (error.response) {
        alert(`Login failed: ${error.response.data.message || 'Server error'}`);
      } else {
        alert('Login failed: Unable to connect to server.');
      }
    }
  };

  return (
    <div className="container">
      <div className="header">
        <div className="text-t1">Supply Chain Finance</div>
        <div className="text"> Buyer Login</div>
        <div className="underline"></div>
      </div>
      <div className="inputs">
        <div className="input">
          <img src={phone_icon} alt="Phone Icon" />
          <input
            type="phone"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
        <div className="input">
          <img src={password_icon} alt="Password Icon" />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div className="input captcha-container">
          <div className="captcha-display">{captcha}</div>
          <input
            type="text"
            placeholder="Enter CAPTCHA"
            value={captchaInput}
            onChange={(e) => setCaptchaInput(e.target.value)}
          />
          <div className="submit update-captcha" onClick={generateCaptcha}>
            <FaSyncAlt className="update-icon" />
          </div>
        </div>
        {captchaError && <div className="captcha-error">Invalid CAPTCHA. Please try again.</div>}
      </div>

      {/* Success and Error Messages */}
      {loginSuccess && (
        <div className="success-message">
          <FaCheckCircle className="success-icon" /> Login Successful!
        </div>
      )}
      {loginError && (
        <div className="error-message">
          <FaExclamationCircle className="error-icon" /> Login Failed! Please try again.
        </div>
      )}

      <div className="submit-container">
        <div className="submit" onClick={handleLogin}>
          Login
        </div>
      </div>
<div className="register-container">
  <div className="register" onClick={() => navigate('/buyer-registration')}>
    Register as Buyer
  </div>
</div>


    </div>
    
  );
};

export default LoginSignup;
