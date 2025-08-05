import { useState } from 'react';
import { FiLogOut, FiMenu } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import '../../styles/Logout.css';
import rnetIcon from '../Assets/rnet.png'; // Import the icon image
import rnetImg from '../Assets/rupaynetfont.png'; // Import the font image

const Logout = ({ onLogout }) => {
  const navigate = useNavigate();
   const [isSidebarOpen, setSidebarOpen] = useState(false); // 👈 Sidebar state

  const handleLogout = () => {
    onLogout(); // Update parent component state to logged out
    alert('You have been logged out successfully!');
    navigate('/'); // Redirect to login page
  };


   const toggleSidebar = () => {
    setSidebarOpen(!isSidebarOpen);
  };

   const goToInvoiceForm = () => {
    navigate('/scf-create-invoice-application'); // 🚀 Navigate to the Invoice Application
  };

  const goToApplicationForm = () => {
    navigate('/scf-application'); // 🚀 Navigate to the Invoice Form S1 to S7
  };


  

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">  

         <button className="menu-toggle" onClick={toggleSidebar} title="Toggle Menu">
          <FiMenu className="menu-icon" />
        </button>      
        <button className="logout-button" onClick={handleLogout} title="Logout">
        <FiLogOut className="logout-icon" /> 
        </button>
      </header>

       <aside className={`sidebar ${isSidebarOpen ? 'open' : 'closed'}`}>
        <ul>
          <li>
            <button onClick={goToInvoiceForm} className="menu-button">
              Invoice Application Form
            </button>
          </li>
        </ul>
         <ul>
          <li>
            <button onClick={goToApplicationForm} className="menu-button">
              Application Form
            </button>
          </li>
        </ul>
         
      </aside>



      <div className="content">
      <div className="header-images">
      <img src={rnetIcon} alt="RNet Icon" className="rnet-icon" />
      <img src={rnetImg} alt="RupayNet Font" className="rnet-font" />
        </div>
        <h2>WELCOME SUPPLY CHAIN FINANCE</h2>
        <p>Explore the platform</p>
      </div>

      

      
      
      
      
      <footer className="footer">
        <p>&copy; 2024 Rupenet Payments. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Logout;