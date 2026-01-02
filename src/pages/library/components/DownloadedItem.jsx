import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const DownloadedItem = ({ item, onDelete }) => {
  const formatFileSize = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024)?.toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024))?.toFixed(1)} MB`;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="group flex items-center gap-3 md:gap-4 p-3 md:p-4 rounded-lg hover:bg-muted transition-smooth">
      <div className="w-14 h-14 md:w-16 md:h-16 flex-shrink-0 rounded-lg overflow-hidden bg-muted">
        <Image
          src={item?.coverImage}
          alt={item?.coverImageAlt}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="text-sm md:text-base font-semibold text-foreground truncate mb-1">
          {item?.title}
        </h4>
        <p className="text-xs md:text-sm text-muted-foreground truncate mb-1">
          {item?.artist}
        </p>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Icon name="Download" size={14} />
          <span>{formatFileSize(item?.fileSize)}</span>
          <span>•</span>
          <span>{formatDate(item?.downloadedAt)}</span>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <div className={`
          px-2 py-1 rounded-full text-xs font-medium
          ${item?.quality === 'High' ? 'bg-success/10 text-success' : 'bg-muted text-muted-foreground'}
        `}>
          {item?.quality}
        </div>

        <button
          onClick={(e) => {
            e?.stopPropagation();
            onDelete(item?.id);
          }}
          className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-full
            text-muted-foreground hover:text-error hover:bg-error/10 transition-smooth"
          aria-label="Delete download"
        >
          <Icon name="Trash2" size={18} />
        </button>
      </div>
    </div>
  );
};

export default DownloadedItem;