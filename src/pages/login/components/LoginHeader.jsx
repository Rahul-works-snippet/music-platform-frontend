import React from 'react';
import Icon from '../../../components/AppIcon';

const LoginHeader = () => {
  return (
    <div className="text-center mb-8 md:mb-10 lg:mb-12">
      <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-2xl bg-primary/10 mb-4 md:mb-5 lg:mb-6">
        <Icon
          name="Music"
          size={32}
          className="text-primary md:w-10 md:h-10 lg:w-12 lg:h-12"
        />
      </div>
      <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-2 md:mb-3">
        Welcome Back
      </h1>
      <p className="text-sm md:text-base text-muted-foreground max-w-sm mx-auto">
        Sign in to continue your streaming experience and access your personalized playlists
      </p>
    </div>
  );
};

export default LoginHeader;