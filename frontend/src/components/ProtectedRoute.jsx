
import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  // 1. Fetch the user object from localStorage
  const userString = localStorage.getItem('user');
  // 2. Parse the JSON data safely
  const user = userString ? JSON.parse(userString) : null;
  
  // 3. If there is no user logged in, redirect them immediately to the login page
  if (!user || !user.token) {
    return <Navigate to="/login" replace />;
  }
  

  // 4. If they are authenticated, render the dashboard layouts/pages seamlessly
  return children;
};

export default ProtectedRoute;