
import { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import '../App.css';

function ClaimForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    admissionNumber: '',
    phone: '',
    email: '',
    explanation: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError('');

    const claimData = {
      item: Number(id),
      full_name: formData.fullName,
      admission_number: formData.admissionNumber,
      phone: formData.phone,
      email: formData.email,
      explanation: formData.explanation
    };

    try {
      const token = localStorage.getItem('campusfind_token');

      const response = await fetch(
        'http://127.0.0.1:8000/api/claims/',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Token ${token}`
          },
          body: JSON.stringify(claimData)
        }
      );

      if (response.status === 401) {
        localStorage.removeItem('campusfind_token');
        localStorage.removeItem('campusfind_user');
        navigate('/login', { replace: true });
        return;
      }

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(JSON.stringify(errorData));
      }

      alert('Your claim has been submitted successfully!');
      navigate('/items');

    } catch (error) {
      setError('Failed to submit claim: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="report-page">

      <nav className="items-navbar">
        <h2>CampusFind</h2>

        <div>
          <Link to="/">Home</Link>
          <Link to="/items">View Items</Link>
        </div>
      </nav>

      <section className="report-header">
        <h1>Claim an Item</h1>
        <p>
          Provide your details and explain why this item
          belongs to you.
        </p>
      </section>

      <div className="report-container">

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="fullName"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Admission Number / Staff ID</label>
            <input
              type="text"
              name="admissionNumber"
              placeholder="Enter your admission number or staff ID"
              value={formData.admissionNumber}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email address"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Explain Why This Item Belongs to You</label>
            <textarea
              name="explanation"
              placeholder="Describe the item and provide details that can help verify your ownership..."
              value={formData.explanation}
              onChange={handleChange}
              rows="5"
              required
            />
          </div>

          {error && <p style={{ color: 'red' }}>{error}</p>}

          <button
            type="submit"
            className="register-submit"
            disabled={loading}
          >
            {loading ? 'Submitting...' : 'Submit Claim'}
          </button>

        </form>

        <div style={{ marginTop: '25px' }}>
          <Link to={`/items/${id}`}>Back to Item Details</Link>
        </div>

      </div>

    </div>
  );
}

export default ClaimForm;
