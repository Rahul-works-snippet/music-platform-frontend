import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const LoginRedirect = () => {
  return (
    <div className="text-center space-y-3 md:space-y-4">
      <div className="flex items-center gap-3 md:gap-4">
        <div className="flex-1 h-px bg-border" />
        <span className="text-xs md:text-sm text-muted-foreground">OR</span>
        <div className="flex-1 h-px bg-border" />
      </div>

      <div className="p-4 md:p-5 lg:p-6 bg-muted/30 rounded-lg border border-border">
        <p className="text-sm md:text-base text-muted-foreground mb-3">
          Already have an account?
        </p>
        <Link
          to="/login"
          className="inline-flex items-center gap-2 text-sm md:text-base font-medium text-primary hover:text-primary/80 transition-smooth"
        >
          <Icon name="LogIn" size={20} />
          Sign in to your account
        </Link>
      </div>
    </div>
  );
};

export default LoginRedirect;