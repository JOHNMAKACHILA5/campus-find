
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../App.css';

function Items() {
  const navigate = useNavigate();

  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [loggingOut, setLoggingOut] = useState(false);

  const savedUser = JSON.parse(
    localStorage.getItem('campusfind_user') || '{}'
  );

  useEffect(() => {
    async function fetchItems() {
      try {
        const token = localStorage.getItem('campusfind_token');

        const response = await fetch(
          'http://127.0.0.1:8000/api/items/',
          {
            headers: {
              Authorization: `Token ${token}`,
            },
          }
        );

        if (!response.ok) {
          if (response.status === 401) {
            throw new Error('Your session has expired. Please log in again.');
          }
          throw new Error('Failed to load items.');
        }

        const data = await response.json();
        setItems(data);
      } catch (err) {
        setError(err.message || 'Unable to connect to Django.');
      } finally {
        setLoading(false);
      }
    }

    fetchItems();
  }, []);

  async function handleLogout() {
    if (loggingOut) return;

    setLoggingOut(true);
    const token = localStorage.getItem('campusfind_token');

    try {
      await fetch('http://127.0.0.1:8000/api/logout/', {
        method: 'POST',
        headers: {
          Authorization: `Token ${token}`,
          'Content-Type': 'application/json',
        },
      });
    } catch (err) {
      console.log('Logout request could not reach Django.');
    } finally {
      localStorage.removeItem('campusfind_token');
      localStorage.removeItem('campusfind_user');
      navigate('/login', { replace: true });
    }
  }

  const filteredItems = items.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase()) ||
      item.location.toLowerCase().includes(search.toLowerCase());

    const matchesType =
      selectedType === 'All' || item.item_type === selectedType;

    const matchesCategory =
      selectedCategory === 'All' ||
      item.category === selectedCategory;

    return matchesSearch && matchesType && matchesCategory;
  });

  const categories = [
    'All',
    ...new Set(items.map((item) => item.category)),
  ];

  return (
    <div className="items-page">
      <nav className="navbar">
        <div className="logo">
          <Link to="/">CampusFind</Link>
        </div>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/items">Available Items</Link>
          <Link to="/report-lost">Report Lost</Link>
          <Link to="/report-found">Report Found</Link>

          <Link
            to="/my-claims"
            style={{
              color: '#cbd5e1',
              fontSize: '14px',
              fontWeight: '600',
              textDecoration: 'none',
              display: 'inline-block',
            }}
          >
            My Claims
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            style={{
              backgroundColor: '#dc2626',
              color: 'white',
              border: 'none',
              padding: '10px 18px',
              borderRadius: '5px',
              cursor: 'pointer',
              fontWeight: 'bold',
            }}
          >
            {loggingOut ? 'Logging out...' : 'Logout'}
          </button>
        </div>
      </nav>

      <div className="items-container">
        <div className="welcome-section">
          <h2>
            Welcome, {savedUser.full_name || 'CampusFind User'}!
          </h2>

          <p>
            Admission Number: {savedUser.admission_number || 'Not available'}
          </p>
        </div>

        <h1>Lost and Found Items</h1>
        <p>Search for lost and found items around your campus.</p>

        <div className="search-section">
          <input
            type="text"
            placeholder="Search by item name, category or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="filter-section">
          <div>
            <label>Item Type</label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
            >
              <option value="All">All Items</option>
              <option value="Lost">Lost Items</option>
              <option value="Found">Found Items</option>
            </select>
          </div>

          <div>
            <label>Category</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category === 'All' ? 'All Categories' : category}
                </option>
              ))}
            </select>
          </div>
        </div>

        <h2>Available Items ({filteredItems.length})</h2>

        {loading && <p>Loading items...</p>}

        {error && (
          <p style={{ color: 'red' }}>{error}</p>
        )}

        {!loading && !error && filteredItems.length === 0 && (
          <p>No items found.</p>
        )}

        <div className="items-grid">
          {filteredItems.map((item) => (
            <div className="item-card" key={item.id}>
              {item.image && (
                <img
                  src={
                    item.image.startsWith('http')
                      ? item.image
                      : `http://127.0.0.1:8000${item.image}`
                  }
                  alt={item.name}
                  className="item-image"
                />
              )}

              <div className="item-card-content">
                <span
                  className={
                    item.item_type === 'Lost'
                      ? 'item-type lost'
                      : 'item-type found'
                  }
                >
                  {item.item_type}
                </span>

                <h3>{item.name}</h3>

                <p><strong>Category:</strong> {item.category}</p>
                <p><strong>Location:</strong> {item.location}</p>
                <p><strong>Date:</strong> {item.date_reported}</p>

                <Link to={`/items/${item.id}`}>
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Items;
