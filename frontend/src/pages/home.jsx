
import { Link } from 'react-router-dom';
import '../App.css';

function Home() {

  function handleLogout() {
    localStorage.removeItem('campusfind_token');
    localStorage.removeItem('campusfind_user');
    alert('You have logged out successfully!');
  }

  return (
    <div className="app">

      {/* Navigation bar */}
      <nav className="navbar">

        <h2 className="logo">CampusFind</h2>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <a href="#about">About</a>
          <Link to="/items">Lost & Found</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="nav-buttons">

          <Link to="/login" className="login-btn">
            Login
          </Link>

          <Link to="/register" className="register-btn">
            Register
          </Link>

          <Link
            to="/"
            onClick={handleLogout}
            style={{
              backgroundColor: '#dc2626',
              color: 'white',
              padding: '10px 20px',
              borderRadius: '6px',
              textDecoration: 'none',
              marginLeft: '10px',
              display: 'inline-block'
            }}
          >
            Logout
          </Link>

        </div>
      </nav>

      {/* Hero section */}
      <section className="hero">
        <div className="hero-content">

          <h1>
            Lost Something?
            <br />
            <span>Let's Help You Find It.</span>
          </h1>

          <p>
            CampusFind helps students and university staff
            report lost belongings, discover found items and
            reconnect people with their possessions.
          </p>

          <div className="hero-buttons">

            <Link to="/report-lost" className="primary-btn">
              Report Lost Item
            </Link>

            <Link to="/report-found" className="secondary-btn">
              Report Found Item
            </Link>

          </div>

        </div>
      </section>

      {/* Main features */}
      <section className="features" id="about">

        <h2>How CampusFind Works</h2>

        <div className="feature-container">

          <div className="feature-card">
            <h3>Report Lost Items</h3>
            <p>
              Report belongings you have misplaced
              within the university.
            </p>
          </div>

          <div className="feature-card">
            <h3>Report Found Items</h3>
            <p>
              Help others recover their belongings
              by reporting items you have found.
            </p>
          </div>

          <div className="feature-card">
            <h3>Find Your Belongings</h3>
            <p>
              Search reported items and submit
              ownership claims.
            </p>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>
          © 2026 CampusFind. All Rights Reserved.
        </p>
        <p>
          <Link to="/contact">Contact CampusFind Support</Link>
        </p>
      </footer>

    </div>
  );
}

export default Home;
