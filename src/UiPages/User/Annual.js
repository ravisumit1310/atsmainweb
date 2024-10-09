import React from 'react';

const Annual = () => {
  return (
    <div
      style={{
        backgroundColor: 'white',
        padding: '2rem',
        borderRadius: '0.5rem',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
        width: '100%',
        maxWidth: '1024px',
        margin: '0 auto',
      }}
    >
      <h2
        style={{
          fontSize: '1.5rem',
          fontWeight: '600',
          color: '#2d3748',
          marginBottom: '0.5rem',
        }}
      >
        Annual Income
      </h2>
      <p style={{ color: '#718096', marginBottom: '1.5rem' }}>
        Select one of the options
      </p>
      <form>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1rem',
            marginBottom: '1.5rem',
            // Responsive behavior: switch to a list on mobile screens
            gridTemplateColumns: '1fr', // Default to single-column for mobile
          }}
        >
          {/* Apply media query to switch between grid and list layout */}
          <style>
            {`
            @media (min-width: 768px) {
              div[style*="grid-template-columns"] {
                grid-template-columns: repeat(3, 1fr) !important;
              }
            }
          `}
          </style>

          {/* Radio buttons */}
          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '1rem',
              border: '1px solid #cbd5e0',
              borderRadius: '0.5rem',
              cursor: 'pointer',
            }}
          >
            <input
              type="radio"
              name="income"
              style={{
                marginRight: '0.5rem',
                height: '1.25rem',
                width: '1.25rem',
                accentColor: '#38a169',
              }}
            />
            <span style={{ color: '#4a5568' }}>Upto 1 Lakh</span>
          </label>

          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '1rem',
              border: '1px solid #cbd5e0',
              borderRadius: '0.5rem',
              cursor: 'pointer',
            }}
          >
            <input
              type="radio"
              name="income"
              style={{
                marginRight: '0.5rem',
                height: '1.25rem',
                width: '1.25rem',
                accentColor: '#38a169',
              }}
            />
            <span style={{ color: '#4a5568' }}>1 Lakh - 5 Lakh</span>
          </label>

          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '1rem',
              border: '1px solid #cbd5e0',
              borderRadius: '0.5rem',
              cursor: 'pointer',
            }}
          >
            <input
              type="radio"
              name="income"
              style={{
                marginRight: '0.5rem',
                height: '1.25rem',
                width: '1.25rem',
                accentColor: '#38a169',
              }}
            />
            <span style={{ color: '#4a5568' }}>5 Lakh - 10 Lakh</span>
          </label>

          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '1rem',
              border: '1px solid #cbd5e0',
              borderRadius: '0.5rem',
              cursor: 'pointer',
            }}
          >
            <input
              type="radio"
              name="income"
              style={{
                marginRight: '0.5rem',
                height: '1.25rem',
                width: '1.25rem',
                accentColor: '#38a169',
              }}
            />
            <span style={{ color: '#4a5568' }}>10 Lakh - 25 Lakh</span>
          </label>

          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '1rem',
              border: '1px solid #cbd5e0',
              borderRadius: '0.5rem',
              cursor: 'pointer',
            }}
          >
            <input
              type="radio"
              name="income"
              style={{
                marginRight: '0.5rem',
                height: '1.25rem',
                width: '1.25rem',
                accentColor: '#38a169',
              }}
            />
            <span style={{ color: '#4a5568' }}>25 Lakh - 50 Lakh</span>
          </label>

          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '1rem',
              border: '1px solid #cbd5e0',
              borderRadius: '0.5rem',
              cursor: 'pointer',
            }}
          >
            <input
              type="radio"
              name="income"
              style={{
                marginRight: '0.5rem',
                height: '1.25rem',
                width: '1.25rem',
                accentColor: '#38a169',
              }}
            />
            <span style={{ color: '#4a5568' }}>50 Lakh - 1 Crore</span>
          </label>

          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '1rem',
              border: '1px solid #cbd5e0',
              borderRadius: '0.5rem',
              cursor: 'pointer',
            }}
          >
            <input
              type="radio"
              name="income"
              style={{
                marginRight: '0.5rem',
                height: '1.25rem',
                width: '1.25rem',
                accentColor: '#38a169',
              }}
            />
            <span style={{ color: '#4a5568' }}>1 Crore - 5 Crores</span>
          </label>

          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '1rem',
              border: '1px solid #cbd5e0',
              borderRadius: '0.5rem',
              cursor: 'pointer',
            }}
          >
            <input
              type="radio"
              name="income"
              style={{
                marginRight: '0.5rem',
                height: '1.25rem',
                width: '1.25rem',
                accentColor: '#38a169',
              }}
            />
            <span style={{ color: '#4a5568' }}>More than 5 Crores</span>
          </label>
        </div>
        <button
          type="submit"
          style={{
            backgroundColor: '#38a169',
            color: 'white',
            padding: '0.75rem 1.5rem',
            borderRadius: '0.5rem',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default Annual;
