import React from 'react';
import { Navigate } from 'react-router-dom';
import AuthentificationService from './services/authentificationService';

type PrivateRouteProps = {
  children: React.ReactNode;
};

const PrivateRoute = ({ children }: PrivateRouteProps) => {
  if (!AuthentificationService.isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

export default PrivateRoute;