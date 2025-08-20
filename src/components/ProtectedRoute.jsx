import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ user, children }) => {
  if (!user) {
    // User is not logged in → redirect to /login
    return <Navigate to="/login" replace />;
  }

  // User is logged in → render the children (protected component)
  return children;
};

export default ProtectedRoute;
