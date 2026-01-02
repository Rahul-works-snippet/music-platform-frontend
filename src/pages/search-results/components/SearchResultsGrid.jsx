import React from 'react';
import TrackResultItem from './TrackResultItem';
import AlbumResultCard from './AlbumResultCard';
import PodcastResultItem from './PodcastResultItem';
import ArtistResultCard from './ArtistResultCard';
import PlaylistResultCard from './PlaylistResultCard';
import Icon from '../../../components/AppIcon';


const SearchResultsGrid = ({ 
  results, 
  activeTab, 
  onPlay, 
  onAddToPlaylist, 
  onToggleFavorite,
  onSubscribe,
  onFollow 
}) => {
  const renderResults = () => {
    if (!results || results?.length === 0) {
      return (
        <div className="text-center py-12">
          <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
            <Icon name="Search" size={32} className="text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">
            No results found
          </h3>
          <p className="text-muted-foreground">
            Try adjusting your search terms or filters
          </p>
        </div>
      );
    }

    switch (activeTab) {
      case 'music':
        return (
          <div className="space-y-2">
            {results?.filter(item => item?.type === 'track')?.map((track) => (
              <TrackResultItem
                key={track?.id}
                track={track}
                onPlay={onPlay}
                onAddToPlaylist={onAddToPlaylist}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>
        );

      case 'podcasts':
        return (
          <div className="space-y-4">
            {results?.filter(item => item?.type === 'podcast')?.map((podcast) => (
              <PodcastResultItem
                key={podcast?.id}
                podcast={podcast}
                onPlay={onPlay}
                onSubscribe={onSubscribe}
              />
            ))}
          </div>
        );

      case 'artists':
        return (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {results?.filter(item => item?.type === 'artist')?.map((artist) => (
              <ArtistResultCard
                key={artist?.id}
                artist={artist}
                onFollow={onFollow}
              />
            ))}
          </div>
        );

      case 'playlists':
        return (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {results?.filter(item => item?.type === 'playlist')?.map((playlist) => (
              <PlaylistResultCard
                key={playlist?.id}
                playlist={playlist}
                onPlay={onPlay}
                onFollow={onFollow}
              />
            ))}
          </div>
        );

      case 'all':
      default:
        const tracks = results?.filter(item => item?.type === 'track')?.slice(0, 5);
        const albums = results?.filter(item => item?.type === 'album')?.slice(0, 6);
        const podcasts = results?.filter(item => item?.type === 'podcast')?.slice(0, 3);
        const artists = results?.filter(item => item?.type === 'artist')?.slice(0, 6);
        const playlists = results?.filter(item => item?.type === 'playlist')?.slice(0, 6);

        return (
          <div className="space-y-8">
            {tracks?.length > 0 && (
              <section>
                <h3 className="text-lg font-semibold text-foreground mb-4">Top Songs</h3>
                <div className="space-y-2">
                  {tracks?.map((track) => (
                    <TrackResultItem
                      key={track?.id}
                      track={track}
                      onPlay={onPlay}
                      onAddToPlaylist={onAddToPlaylist}
                      onToggleFavorite={onToggleFavorite}
                    />
                  ))}
                </div>
              </section>
            )}
            {albums?.length > 0 && (
              <section>
                <h3 className="text-lg font-semibold text-foreground mb-4">Albums</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                  {albums?.map((album) => (
                    <AlbumResultCard
                      key={album?.id}
                      album={album}
                      onPlay={onPlay}
                    />
                  ))}
                </div>
              </section>
            )}
            {artists?.length > 0 && (
              <section>
                <h3 className="text-lg font-semibold text-foreground mb-4">Artists</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                  {artists?.map((artist) => (
                    <ArtistResultCard
                      key={artist?.id}
                      artist={artist}
                      onFollow={onFollow}
                    />
                  ))}
                </div>
              </section>
            )}
            {playlists?.length > 0 && (
              <section>
                <h3 className="text-lg font-semibold text-foreground mb-4">Playlists</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                  {playlists?.map((playlist) => (
                    <PlaylistResultCard
                      key={playlist?.id}
                      playlist={playlist}
                      onPlay={onPlay}
                      onFollow={onFollow}
                    />
                  ))}
                </div>
              </section>
            )}
            {podcasts?.length > 0 && (
              <section>
                <h3 className="text-lg font-semibold text-foreground mb-4">Podcasts</h3>
                <div className="space-y-4">
                  {podcasts?.map((podcast) => (
                    <PodcastResultItem
                      key={podcast?.id}
                      podcast={podcast}
                      onPlay={onPlay}
                      onSubscribe={onSubscribe}
                    />
                  ))}
                </div>
              </section>
            )}
          </div>
        );
    }
  };

  return (
    <div className="flex-1">
      {renderResults()}
    </div>
  );
};

export default SearchResultsGrid;