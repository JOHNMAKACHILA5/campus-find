
import { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import '../App.css';

function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const savedUser = JSON.parse(
    localStorage.getItem('campusfind_user') || '{}'
  );

  const [formData, setFormData] = useState({
    name: '',
    category: '',
    item_type: 'Lost',
    location: '',
    contact: '',
    date_reported: '',
    description: ''
  });

  const isOwner = item && Number(item.user) === Number(savedUser.user_id);

  useEffect(() => {
    async function fetchItem() {
      try {
        const token = localStorage.getItem('campusfind_token');

        const response = await fetch(
          `http://127.0.0.1:8000/api/items/${id}/`,
          {
            headers: {
              Authorization: `Token ${token}`
            }
          }
        );

        if (response.status === 401) {
          localStorage.removeItem('campusfind_token');
          localStorage.removeItem('campusfind_user');
          navigate('/login', { replace: true });
          return;
        }

        if (!response.ok) {
          throw new Error('Item could not be found.');
        }

        const data = await response.json();

        setItem(data);

        setFormData({
          name: data.name,
          category: data.category,
          item_type: data.item_type,
          location: data.location,
          contact: data.contact,
          date_reported: data.date_reported,
          description: data.description
        });

      } catch (error) {
        setError(error.message || 'Unable to load item details.');
      } finally {
        setLoading(false);
      }
    }

    fetchItem();
  }, [id, navigate]);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  async function handleUpdate(e) {
    e.preventDefault();
    setSaving(true);
    setError('');

    try {
      const token = localStorage.getItem('campusfind_token');

      const response = await fetch(
        `http://127.0.0.1:8000/api/items/${id}/`,
        {
          method: 'PATCH',
          headers: {
            Authorization: `Token ${token}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(formData)
        }
      );

      if (response.status === 403) {
        throw new Error('You are not allowed to edit this item.');
      }

      if (!response.ok) {
        const data = await response.json();
        throw new Error(
          data.detail || 'Unable to update item. Check your information.'
        );
      }

      const updatedItem = await response.json();

      setItem(updatedItem);
      setEditing(false);

      alert('Item updated successfully!');

    } catch (error) {
      setError(error.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    const confirmed = window.confirm(
      'Are you sure you want to delete this item? This action cannot be undone.'
    );

    if (!confirmed) return;

    setDeleting(true);
    setError('');

    try {
      const token = localStorage.getItem('campusfind_token');

      const response = await fetch(
        `http://127.0.0.1:8000/api/items/${id}/`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Token ${token}`
          }
        }
      );

      if (response.status === 403) {
        throw new Error('You are not allowed to delete this item.');
      }

      if (!response.ok) {
        throw new Error('Unable to delete this item.');
      }

      alert('Item deleted successfully!');
      navigate('/items', { replace: true });

    } catch (error) {
      setError(error.message);
    } finally {
      setDeleting(false);
    }
  }

  if (loading) {
    return <p>Loading item details...</p>;
  }

  if (error && !item) {
    return (
      <div className="report-container">
        <h2>Item Not Found</h2>
        <p>{error}</p>
        <Link to="/items">Return to Items</Link>
      </div>
    );
  }

  if (!item) {
    return null;
  }

  return (
    <div className="report-page">

      <nav className="items-navbar">
        <h2>CampusFind</h2>
        <div>
          <Link to="/">Home</Link>
          <Link to="/items">View Items</Link>
          <Link to="/my-claims">My Claims</Link>
        </div>
      </nav>

      <section className="report-header">
        <h1>Item Details</h1>
        <p>View information about this reported item.</p>
      </section>

      <div className="report-container">

        {error && (
          <p style={{ color: 'red', marginBottom: '15px' }}>
            {error}
          </p>
        )}

        {!editing ? (
          <>
            <span className={`item-status ${item.item_type.toLowerCase()}`}>
              {item.item_type}
            </span>

            {item.image && (
              <img
                src={
                  item.image.startsWith('http')
                    ? item.image
                    : `http://127.0.0.1:8000${item.image}`
                }
                alt={item.name}
                style={{
                  width: '100%',
                  maxWidth: '500px',
                  height: '300px',
                  objectFit: 'contain',
                  display: 'block',
                  margin: '20px auto'
                }}
              />
            )}

            <h2>{item.name}</h2>

            <p>{item.description}</p>

            <div className="item-details">
              <p><strong>Category:</strong> {item.category}</p>
              <p><strong>Location:</strong> {item.location}</p>
              <p><strong>Date Reported:</strong> {item.date_reported}</p>
              <p><strong>Contact:</strong> {item.contact}</p>
            </div>

            {item.item_type === 'Found' && (
              <Link
                to={`/claim/${item.id}`}
                className="claim-item-btn"
              >
                Claim This Item
              </Link>
            )}

            {isOwner && (
              <div style={{
                display: 'flex',
                gap: '12px',
                flexWrap: 'wrap',
                marginTop: '25px'
              }}>
                <button
                  type="button"
                  onClick={() => setEditing(true)}
                  style={{
                    backgroundColor: '#2563eb',
                    color: 'white',
                    padding: '12px 22px',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer'
                  }}
                >
                  Edit Item
                </button>

                <button
                  type="button"
                  onClick={handleDelete}
                  disabled={deleting}
                  style={{
                    backgroundColor: '#dc2626',
                    color: 'white',
                    padding: '12px 22px',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer'
                  }}
                >
                  {deleting ? 'Deleting...' : 'Delete Item'}
                </button>
              </div>
            )}
          </>
        ) : (
          <>
            <h2>Edit Item</h2>
            <p>Update the information about your reported item.</p>

            <form onSubmit={handleUpdate}>

              <div className="form-group">
                <label>Item Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Category</label>
                <input
                  type="text"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Item Type</label>
                <select
                  name="item_type"
                  value={formData.item_type}
                  onChange={handleChange}
                  required
                >
                  <option value="Lost">Lost</option>
                  <option value="Found">Found</option>
                </select>
              </div>

              <div className="form-group">
                <label>Location</label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Contact</label>
                <input
                  type="text"
                  name="contact"
                  value={formData.contact}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Date Reported</label>
                <input
                  type="date"
                  name="date_reported"
                  value={formData.date_reported}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows="5"
                />
              </div>

              <div style={{
                display: 'flex',
                gap: '12px',
                flexWrap: 'wrap'
              }}>
                <button
                  type="submit"
                  disabled={saving}
                  style={{
                    backgroundColor: '#2563eb',
                    color: 'white',
                    padding: '12px 22px',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer'
                  }}
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setEditing(false);
                    setError('');
                  }}
                  style={{
                    backgroundColor: '#64748b',
                    color: 'white',
                    padding: '12px 22px',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer'
                  }}
                >
                  Cancel
                </button>
              </div>

            </form>
          </>
        )}

        <div style={{ marginTop: '25px' }}>
          <Link to="/items">Back to Items</Link>
        </div>

      </div>
    </div>
  );
}

export default ItemDetails;
