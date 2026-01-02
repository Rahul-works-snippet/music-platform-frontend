import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';


const AlbumResultCard = ({ album, onPlay }) => {
  const handlePlayClick = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    onPlay(album);
  };

  return (
    <Link
      to={`/album/${album?.id}`}
      className="group block bg-card rounded-lg p-4 hover:bg-muted/50 transition-smooth"
    >
      <div className="relative mb-3">
        <div className="aspect-square rounded-lg overflow-hidden bg-muted">
          <Image
            src={album?.coverImage}
            alt={album?.coverImageAlt}
            className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
          />
        </div>
        <button
          onClick={handlePlayClick}
          className="absolute bottom-2 right-2 w-12 h-12 bg-primary text-primary-foreground 
            rounded-full flex items-center justify-center shadow-warm-lg
            opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0
            transition-all duration-300 hover:scale-110"
        >
          <Icon name="Play" size={20} />
        </button>
      </div>
      <div className="space-y-1">
        <h3 className="font-semibold text-foreground truncate text-sm md:text-base">
          {album?.title}
        </h3>
        <p className="text-muted-foreground truncate text-xs md:text-sm">
          {album?.artist}
        </p>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span>{album?.year}</span>
          <span>•</span>
          <span>{album?.trackCount} tracks</span>
        </div>
      </div>
    </Link>
  );
};

export default AlbumResultCard;