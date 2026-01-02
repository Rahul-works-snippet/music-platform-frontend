import React from 'react';
import Icon from '../../../components/AppIcon';

const TrackListHeader = ({ 
  allSelected, 
  onToggleSelectAll, 
  selectedCount,
  onRemoveSelected,
  onAddSelectedToPlaylist
}) => {
  return (
    <div className="hidden lg:block">
      <div className="grid grid-cols-[auto_1fr_1fr_1fr_auto_auto_auto] gap-4 items-center px-4 py-3 border-b border-border">
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={allSelected}
            onChange={onToggleSelectAll}
            className="w-4 h-4 rounded border-border text-primary focus:ring-3 focus:ring-primary"
            aria-label="Select all tracks"
          />
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
            #
          </span>
        </div>

        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
          Title
        </span>

        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
          Album
        </span>

        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
          Date Added
        </span>

        <div className="w-8" />

        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
          <Icon name="Clock" size={16} />
        </span>

        <div className="w-8" />
      </div>

      {selectedCount > 0 && (
        <div className="flex items-center justify-between px-4 py-3 bg-primary/10 border-b border-border">
          <span className="text-sm font-medium text-foreground">
            {selectedCount} track{selectedCount !== 1 ? 's' : ''} selected
          </span>
          <div className="flex gap-2">
            <button
              onClick={onAddSelectedToPlaylist}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:shadow-warm transition-smooth"
            >
              <Icon name="Plus" size={16} />
              <span className="text-sm font-medium">Add to Playlist</span>
            </button>
            <button
              onClick={onRemoveSelected}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-error text-error-foreground hover:shadow-warm transition-smooth"
            >
              <Icon name="Trash2" size={16} />
              <span className="text-sm font-medium">Remove</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TrackListHeader;