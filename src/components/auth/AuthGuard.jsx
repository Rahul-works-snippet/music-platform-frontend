import React, { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
//import { supabase } from "../../lib/supabase";


const AuthGuard = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    // Check current login session
    supabase.auth.getSession().then(({ data }) => {
      setIsAuthenticated(!!data.session);
      setIsLoading(false);
    });

    // Listen for login / logout
    const { data: listener } =
      supabase.auth.onAuthStateChange((_event, session) => {
        setIsAuthenticated(!!session);
      });

    return () => listener.subscription.unsubscribe();
  }, []);

  if (isLoading) {
    return <div className="text-center p-10">Loading...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

export default AuthGuard;
