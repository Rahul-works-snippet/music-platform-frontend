import React from 'react';
import Button from '../../../components/ui/Button';

const SocialLoginButtons = ({ onSocialLogin, isLoading }) => {
  const socialProviders = [
    {
      name: 'Google',
      icon: 'Chrome',
      color: 'hover:bg-muted'
    },
    {
      name: 'Facebook',
      icon: 'Facebook',
      color: 'hover:bg-muted'
    },
    {
      name: 'Apple',
      icon: 'Apple',
      color: 'hover:bg-muted'
    }
  ];

  return (
    <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
      {socialProviders?.map((provider) => (
        <Button
          key={provider?.name}
          variant="outline"
          onClick={() => onSocialLogin(provider?.name?.toLowerCase())}
          disabled={isLoading}
          iconName={provider?.icon}
          iconPosition="left"
          iconSize={20}
          className={provider?.color}
        >
          <span className="hidden md:inline">{provider?.name}</span>
          <span className="md:hidden">{provider?.name}</span>
        </Button>
      ))}
    </div>
  );
};

export default SocialLoginButtons;