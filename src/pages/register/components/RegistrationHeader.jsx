import React from 'react';
import Icon from '../../../components/AppIcon';

const RegistrationHeader = () => {
  return (
    <div className="text-center space-y-3 md:space-y-4">
      <div className="flex justify-center">
        <div className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-2xl bg-primary/10 flex items-center justify-center">
          <Icon name="Music" size={40} className="text-primary" />
        </div>
      </div>
      <div className="space-y-2">
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground">
          Join StreamFlow
        </h1>
        <p className="text-sm md:text-base lg:text-lg text-muted-foreground max-w-md mx-auto">
          Create your account to start streaming millions of songs and podcasts
        </p>
      </div>
    </div>
  );
};

export default RegistrationHeader;