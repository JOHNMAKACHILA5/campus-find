
import { Link } from 'react-router-dom';

function Contact() {
  return (
    <div className="register-page">
      <div className="register-container">

        <h1>Contact Us</h1>

        <p>
          Have questions, need help, or want to report a problem?
          We are here to help.
        </p>

        <div className="form-group">
          <label>Support Email</label>
          <p>jamisi410@gmail.com</p>

          <a
            href="mailto:jamisi410@gmail.com?subject=CampusFind%20Support"
            className="submit-btn"
            style={{
              display: 'block',
              textAlign: 'center',
              textDecoration: 'none',
              marginTop: '10px'
            }}
          >
            Send Us an Email
          </a>
        </div>

        <p style={{ marginTop: '20px' }}>
          <Link to="/">Back to Home</Link>
        </p>

      </div>
    </div>
  );
}

export default Contact;
