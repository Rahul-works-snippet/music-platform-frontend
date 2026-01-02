import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EmptyPlaylistState = ({ onAddSongs }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 md:py-16 lg:py-20 px-4">
      <div className="w-20 h-20 md:w-24 md:h-24 lg:w-32 lg:h-32 rounded-full bg-muted flex items-center justify-center mb-4 md:mb-6">
        <Icon name="Music" size={40} className="text-muted-foreground" />
      </div>

      <h3 className="text-xl md:text-2xl lg:text-3xl font-semibold text-foreground mb-2 text-center">
        Your playlist is empty
      </h3>

      <p className="text-sm md:text-base text-muted-foreground text-center max-w-md mb-6 md:mb-8">
        Start building your perfect playlist by adding your favorite songs. Search for tracks or browse your library to get started.
      </p>

      <Button
        variant="default"
        size="lg"
        iconName="Plus"
        iconPosition="left"
        onClick={onAddSongs}
      >
        Add Songs
      </Button>
    </div>
  );
};

export default EmptyPlaylistState;