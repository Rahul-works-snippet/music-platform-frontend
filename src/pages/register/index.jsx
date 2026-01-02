import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import RegistrationHeader from './components/RegistrationHeader';
import RegistrationForm from './components/RegistrationForm';
import LoginRedirect from './components/LoginRedirect';
import FeaturesList from './components/FeaturesList';

const Register = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const authToken = localStorage.getItem('authToken');
    const userSession = localStorage.getItem('userSession');

    if (authToken && userSession) {
      try {
        const session = JSON.parse(userSession);
        if (session?.expiresAt > Date.now()) {
          navigate('/library', { replace: true });
        }
      } catch (error) {
        localStorage.removeItem('authToken');
        localStorage.removeItem('userSession');
      }
    }
  }, [navigate]);

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-8 lg:py-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-start">
            <div className="w-full">
              <div className="bg-card border border-border rounded-xl md:rounded-2xl shadow-warm-lg p-6 md:p-8 lg:p-10 space-y-6 md:space-y-8">
                <RegistrationHeader />
                <RegistrationForm />
                <LoginRedirect />
              </div>
            </div>

            <div className="w-full lg:sticky lg:top-8">
              <div className="bg-card border border-border rounded-xl md:rounded-2xl shadow-warm-lg p-6 md:p-8 lg:p-10">
                <FeaturesList />
              </div>
            </div>
          </div>
        </div>
      </div>
      <footer className="border-t border-border bg-card mt-12 md:mt-16 lg:mt-20">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs md:text-sm text-muted-foreground text-center md:text-left">
              &copy; {new Date()?.getFullYear()} StreamFlow. All rights reserved.
            </p>
            <div className="flex items-center gap-4 md:gap-6">
              <a
                href="#"
                className="text-xs md:text-sm text-muted-foreground hover:text-foreground transition-smooth"
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="text-xs md:text-sm text-muted-foreground hover:text-foreground transition-smooth"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-xs md:text-sm text-muted-foreground hover:text-foreground transition-smooth"
              >
                Help Center
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Register;