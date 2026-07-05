import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="not-found-page">
      <h1 className="error-code">404</h1>
      <h2 className="error-title">Page not found</h2>
      <Link to="/" className="link-back-dashboard">
        Back to dashboard
      </Link>
    </div>
  );
};

export default NotFound;
