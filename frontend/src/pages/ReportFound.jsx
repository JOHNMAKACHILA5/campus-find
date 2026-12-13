
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../App.css';

function ReportFound() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    itemName: '',
    category: '',
    description: '',
    dateFound: '',
    location: '',
    contact: ''
  });

  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setLoading(true);
    setError('');

    const data = new FormData();

    data.append('name', formData.itemName);
    data.append('category', formData.category);
    data.append('item_type', 'Found');
    data.append('location', formData.location);
    data.append('contact', formData.contact);
    data.append('date_reported', formData.dateFound);
    data.append('description', formData.description);

    if (image) {
      data.append('image', image);
    }

    try {
      const token = localStorage.getItem('campusfind_token');

      const response = await fetch(
        'http://127.0.0.1:8000/api/items/',
        {
          method: 'POST',
          headers: {
            Authorization: `Token ${token}`
          },
          body: data
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(JSON.stringify(errorData));
      }

      alert('Your found item report has been submitted successfully!');
      navigate('/items');

    } catch (error) {
      setError('Failed to submit report: ' + error.message);
    } finally {
      setLoading(false);
    }
  }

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
        <h1>Report a Found Item</h1>
        <p>
          Help someone recover their belongings by reporting
          an item you have found on campus.
        </p>
      </section>

      <div className="report-container">

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Item Name</label>
            <input
              type="text"
              name="itemName"
              placeholder="e.g. Black HP Laptop"
              value={formData.itemName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Item Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="">Select Category</option>
              <option value="Electronics">Electronics</option>
              <option value="Documents">Documents</option>
              <option value="Bags">Bags</option>
              <option value="Clothing">Clothing</option>
              <option value="Accessories">Accessories</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label>Item Description</label>
            <textarea
              name="description"
              placeholder="Describe the item you found..."
              value={formData.description}
              onChange={handleChange}
              rows="4"
              required
            />
          </div>

          <div className="form-group">
            <label>Date Found</label>
            <input
              type="date"
              name="dateFound"
              value={formData.dateFound}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Location Where Item Was Found</label>
            <input
              type="text"
              name="location"
              placeholder="e.g. Main Library"
              value={formData.location}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Your Contact Information</label>
            <input
              type="tel"
              name="contact"
              placeholder="Enter your phone number"
              value={formData.contact}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Upload Item Photograph</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
            />
          </div>

          {error && <p style={{ color: 'red' }}>{error}</p>}

          <button
            type="submit"
            className="register-submit"
            disabled={loading}
          >
            {loading ? 'Submitting...' : 'Submit Found Item Report'}
          </button>

        </form>

      </div>

    </div>
  );
}

export default ReportFound;
