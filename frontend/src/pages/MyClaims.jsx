
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function MyClaims() {
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchClaims() {
      try {
        const token = localStorage.getItem('campusfind_token');

        const response = await fetch(
          'http://127.0.0.1:8000/api/claims/',
          {
            headers: {
              Authorization: `Token ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error('Unable to load your claims. Please log in again.');
        }

        const data = await response.json();
        setClaims(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchClaims();
  }, []);

  function getStatusStyle(status) {
    if (status === 'Approved') {
      return {
        backgroundColor: '#dcfce7',
        color: '#166534',
      };
    }

    if (status === 'Rejected') {
      return {
        backgroundColor: '#fee2e2',
        color: '#991b1b',
      };
    }

    return {
      backgroundColor: '#fef3c7',
      color: '#92400e',
    };
  }

  return (
    <div className="items-page">
      <nav className="navbar">
        <div className="logo">
          <Link to="/">CampusFind</Link>
        </div>

        <div className="nav-links">
          <Link to="/items">Items</Link>
          <Link to="/my-claims">My Claims</Link>
        </div>
      </nav>

      <div className="items-container">
        <h1>My Claims</h1>

        <p>
          Track the progress of items you have submitted claims for.
        </p>

        {loading && <p>Loading your claims...</p>}

        {error && (
          <p style={{ color: 'red' }}>{error}</p>
        )}

        {!loading && !error && claims.length === 0 && (
          <p>You have not submitted any claims yet.</p>
        )}

        <div className="items-grid">
          {claims.map((claim) => (
            <div className="item-card" key={claim.id}>
              <div className="item-card-content">
                <h3>Claim #{claim.id}</h3>

                <p>
                  <strong>Item ID:</strong> {claim.item}
                </p>

                <p>
                  <strong>Full Name:</strong> {claim.full_name}
                </p>

                <p>
                  <strong>Admission Number:</strong>{' '}
                  {claim.admission_number}
                </p>

                <p>
                  <strong>Submitted:</strong>{' '}
                  {new Date(claim.submitted_at).toLocaleDateString()}
                </p>

                <p>
                  <strong>Explanation:</strong> {claim.explanation}
                </p>

                <p style={{ marginTop: '15px' }}>
                  <strong>Status: </strong>

                  <span
                    style={{
                      ...getStatusStyle(claim.status),
                      padding: '6px 12px',
                      borderRadius: '20px',
                      fontWeight: 'bold',
                      display: 'inline-block',
                    }}
                  >
                    {claim.status}
                  </span>
                </p>
              </div>
            </div>
          ))}
        </div>

        <p style={{ marginTop: '25px' }}>
          <Link to="/items">Back to Available Items</Link>
        </p>
      </div>
    </div>
  );
}

export default MyClaims;
