import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const PlaylistHeader = ({ playlist, onEdit, onPlayAll, onShuffle }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(playlist?.title);
  const [editedDescription, setEditedDescription] = useState(playlist?.description);

  const handleSaveEdit = () => {
    onEdit({ title: editedTitle, description: editedDescription });
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setEditedTitle(playlist?.title);
    setEditedDescription(playlist?.description);
    setIsEditing(false);
  };

  return (
    <div className="bg-gradient-to-b from-primary/20 to-transparent rounded-lg p-4 md:p-6 lg:p-8">
      <div className="flex flex-col lg:flex-row gap-4 md:gap-6 lg:gap-8">
        <div className="w-full lg:w-64 aspect-square rounded-lg overflow-hidden shadow-warm-lg flex-shrink-0">
          <Image
            src={playlist?.coverImage}
            alt={playlist?.coverImageAlt}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex-1 flex flex-col justify-end gap-3 md:gap-4">
          <div className="flex items-center gap-2">
            <Icon name="ListMusic" size={20} className="text-primary" />
            <span className="text-xs md:text-sm font-medium text-muted-foreground uppercase tracking-wide">
              Playlist
            </span>
          </div>

          {isEditing ? (
            <div className="space-y-3">
              <input
                type="text"
                value={editedTitle}
                onChange={(e) => setEditedTitle(e?.target?.value)}
                className="w-full bg-input border border-border rounded-lg px-4 py-2 text-2xl md:text-3xl lg:text-4xl font-bold text-foreground focus:outline-none focus:ring-3 focus:ring-primary"
                placeholder="Playlist title"
              />
              <textarea
                value={editedDescription}
                onChange={(e) => setEditedDescription(e?.target?.value)}
                className="w-full bg-input border border-border rounded-lg px-4 py-2 text-sm md:text-base text-muted-foreground focus:outline-none focus:ring-3 focus:ring-primary resize-none"
                rows="2"
                placeholder="Add a description"
              />
              <div className="flex gap-2">
                <Button variant="default" size="sm" onClick={handleSaveEdit}>
                  Save
                </Button>
                <Button variant="outline" size="sm" onClick={handleCancelEdit}>
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground line-clamp-2">
                  {playlist?.title}
                </h1>
                <button
                  onClick={() => setIsEditing(true)}
                  className="p-2 rounded-lg hover:bg-muted transition-smooth"
                  aria-label="Edit playlist"
                >
                  <Icon name="Pencil" size={20} className="text-muted-foreground" />
                </button>
              </div>

              {playlist?.description && (
                <p className="text-sm md:text-base text-muted-foreground line-clamp-2">
                  {playlist?.description}
                </p>
              )}
            </>
          )}

          <div className="flex flex-wrap items-center gap-2 text-xs md:text-sm">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full overflow-hidden bg-muted">
                <Image
                  src={playlist?.creatorAvatar}
                  alt={playlist?.creatorAvatarAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-medium text-foreground">{playlist?.creator}</span>
            </div>
            <span className="text-muted-foreground">•</span>
            <span className="text-muted-foreground">{playlist?.trackCount} songs</span>
            <span className="text-muted-foreground">•</span>
            <span className="text-muted-foreground">{playlist?.totalDuration}</span>
            <span className="text-muted-foreground">•</span>
            <span className="text-muted-foreground capitalize">{playlist?.privacy}</span>
          </div>

          <div className="flex flex-wrap gap-2 md:gap-3 mt-2">
            <Button
              variant="default"
              size="lg"
              iconName="Play"
              iconPosition="left"
              onClick={onPlayAll}
            >
              Play All
            </Button>
            <Button
              variant="outline"
              size="lg"
              iconName="Shuffle"
              iconPosition="left"
              onClick={onShuffle}
            >
              Shuffle
            </Button>
            <Button
              variant="outline"
              size="lg"
              iconName="Plus"
              iconPosition="left"
            >
              Add Songs
            </Button>
            <button
              className="w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center border border-border hover:bg-muted transition-smooth"
              aria-label="More options"
            >
              <Icon name="MoreHorizontal" size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaylistHeader;