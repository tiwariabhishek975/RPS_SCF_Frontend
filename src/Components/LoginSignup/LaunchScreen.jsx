import '../../styles/LaunchScreen.css';

export default function LaunchScreen({ navigate }) {
  return (
    <div className="launch-container">
      <h1>Rupenet</h1>
      <p>Manage your supply chain finances effectively with Rupenet (Buyer)</p>
      <button onClick={() => navigate('signup')}>Get Started</button>
    </div>
  );
}
