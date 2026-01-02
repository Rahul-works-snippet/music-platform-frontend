import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/navigation/Sidebar';
import MobileTabBar from '../../components/navigation/MobileTabBar';
import GlobalAudioPlayer from '../../components/audio/GlobalAudioPlayer';
import LibraryTabs from './components/LibraryTabs';
import LibraryHeader from './components/LibraryHeader';
import LibrarySearch from './components/LibrarySearch';
import PlaylistCard from './components/PlaylistCard';
import LikedSongItem from './components/LikedSongItem';
import RecentlyPlayedItem from './components/RecentlyPlayedItem';
import DownloadedItem from './components/DownloadedItem';
import EmptyState from './components/EmptyState';

const Library = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('playlists');
  const [sortBy, setSortBy] = useState('recent');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  const mockPlaylists = [
  {
    id: 1,
    name: 'Chill Vibes',
    coverImage: "https://images.unsplash.com/photo-1706682386433-cc85791471ff",
    coverImageAlt: 'Peaceful sunset over calm ocean waters with warm orange and purple gradient sky',
    trackCount: 42,
    duration: '2h 45m',
    lastModified: '2025-12-24T10:30:00'
  },
  {
    id: 2,
    name: 'Workout Energy',
    coverImage: "https://images.unsplash.com/photo-1629816502769-555f9d5dbf33",
    coverImageAlt: 'Athletic person running on mountain trail during sunrise with dramatic sky',
    trackCount: 38,
    duration: '2h 15m',
    lastModified: '2025-12-23T15:20:00'
  },
  {
    id: 3,
    name: 'Focus Flow',
    coverImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1020c61d0-1765880035609.png",
    coverImageAlt: 'Minimalist workspace with laptop and coffee cup on wooden desk with natural lighting',
    trackCount: 55,
    duration: '3h 30m',
    lastModified: '2025-12-22T09:15:00'
  },
  {
    id: 4,
    name: 'Night Drive',
    coverImage: "https://images.unsplash.com/photo-1567668899872-39509b1f2fd9",
    coverImageAlt: 'City street at night with neon lights reflecting on wet pavement and blurred car lights',
    trackCount: 29,
    duration: '1h 50m',
    lastModified: '2025-12-21T22:45:00'
  },
  {
    id: 5,
    name: 'Morning Coffee',
    coverImage: "https://images.unsplash.com/photo-1531940016-06f931cee7a1",
    coverImageAlt: 'Steaming cup of coffee on wooden table with morning sunlight streaming through window',
    trackCount: 33,
    duration: '2h 10m',
    lastModified: '2025-12-20T07:30:00'
  },
  {
    id: 6,
    name: 'Party Hits',
    coverImage: "https://images.unsplash.com/photo-1559502898-e32d52a9de3b",
    coverImageAlt: 'Colorful disco ball reflecting vibrant lights in dark nightclub atmosphere',
    trackCount: 47,
    duration: '2h 55m',
    lastModified: '2025-12-19T20:00:00'
  }];


  const mockLikedSongs = [
  {
    id: 1,
    title: 'Midnight Dreams',
    artist: 'Aurora Waves',
    album: 'Celestial Sounds',
    albumArt: "https://images.unsplash.com/photo-1706682386433-cc85791471ff",
    albumArtAlt: 'Peaceful sunset over calm ocean waters with warm orange and purple gradient sky',
    duration: 245,
    likedAt: '2025-12-24T18:30:00'
  },
  {
    id: 2,
    title: 'Electric Pulse',
    artist: 'Neon Nights',
    album: 'Urban Rhythms',
    albumArt: "https://images.unsplash.com/photo-1567668899872-39509b1f2fd9",
    albumArtAlt: 'City street at night with neon lights reflecting on wet pavement and blurred car lights',
    duration: 198,
    likedAt: '2025-12-24T14:20:00'
  },
  {
    id: 3,
    title: 'Mountain Echo',
    artist: 'Nature Sounds',
    album: 'Wilderness',
    albumArt: "https://images.unsplash.com/photo-1629816502769-555f9d5dbf33",
    albumArtAlt: 'Athletic person running on mountain trail during sunrise with dramatic sky',
    duration: 312,
    likedAt: '2025-12-23T09:15:00'
  },
  {
    id: 4,
    title: 'Coffee Shop Jazz',
    artist: 'Smooth Collective',
    album: 'Morning Brew',
    albumArt: "https://images.unsplash.com/photo-1531940016-06f931cee7a1",
    albumArtAlt: 'Steaming cup of coffee on wooden table with morning sunlight streaming through window',
    duration: 267,
    likedAt: '2025-12-22T11:45:00'
  },
  {
    id: 5,
    title: 'Digital Dreams',
    artist: 'Synth Wave',
    album: 'Retro Future',
    albumArt: "https://img.rocket.new/generatedImages/rocket_gen_img_1020c61d0-1765880035609.png",
    albumArtAlt: 'Minimalist workspace with laptop and coffee cup on wooden desk with natural lighting',
    duration: 223,
    likedAt: '2025-12-21T16:30:00'
  }];


  const mockRecentlyPlayed = [
  {
    id: 1,
    title: 'Midnight Dreams',
    artist: 'Aurora Waves',
    type: 'song',
    coverImage: "https://images.unsplash.com/photo-1706682386433-cc85791471ff",
    coverImageAlt: 'Peaceful sunset over calm ocean waters with warm orange and purple gradient sky',
    playedAt: '2025-12-25T04:30:00'
  },
  {
    id: 2,
    title: 'Tech Talk Daily',
    artist: 'Tech Insights',
    type: 'podcast',
    coverImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1020c61d0-1765880035609.png",
    coverImageAlt: 'Minimalist workspace with laptop and coffee cup on wooden desk with natural lighting',
    playedAt: '2025-12-25T02:15:00'
  },
  {
    id: 3,
    title: 'Electric Pulse',
    artist: 'Neon Nights',
    type: 'song',
    coverImage: "https://images.unsplash.com/photo-1567668899872-39509b1f2fd9",
    coverImageAlt: 'City street at night with neon lights reflecting on wet pavement and blurred car lights',
    playedAt: '2025-12-24T22:45:00'
  },
  {
    id: 4,
    title: 'Morning Motivation',
    artist: 'Wellness Pod',
    type: 'podcast',
    coverImage: "https://images.unsplash.com/photo-1531940016-06f931cee7a1",
    coverImageAlt: 'Steaming cup of coffee on wooden table with morning sunlight streaming through window',
    playedAt: '2025-12-24T07:30:00'
  }];


  const mockDownloaded = [
  {
    id: 1,
    title: 'Chill Vibes Playlist',
    artist: '42 songs',
    coverImage: "https://images.unsplash.com/photo-1706682386433-cc85791471ff",
    coverImageAlt: 'Peaceful sunset over calm ocean waters with warm orange and purple gradient sky',
    fileSize: 157286400,
    quality: 'High',
    downloadedAt: '2025-12-23T10:30:00'
  },
  {
    id: 2,
    title: 'Workout Energy',
    artist: '38 songs',
    coverImage: "https://images.unsplash.com/photo-1629816502769-555f9d5dbf33",
    coverImageAlt: 'Athletic person running on mountain trail during sunrise with dramatic sky',
    fileSize: 142606336,
    quality: 'High',
    downloadedAt: '2025-12-22T15:20:00'
  },
  {
    id: 3,
    title: 'Tech Talk Daily - Episode 45',
    artist: 'Tech Insights',
    coverImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1020c61d0-1765880035609.png",
    coverImageAlt: 'Minimalist workspace with laptop and coffee cup on wooden desk with natural lighting',
    fileSize: 52428800,
    quality: 'Standard',
    downloadedAt: '2025-12-21T09:15:00'
  }];


  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 800);
  }, []);

  const handleCreatePlaylist = () => {
    console.log('Creating new playlist...');
  };

  const handleClearHistory = () => {
    console.log('Clearing history...');
  };

  const handleSort = (sortValue) => {
    setSortBy(sortValue);
    console.log('Sorting by:', sortValue);
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    console.log('Searching:', query);
  };

  const handleUnlikeSong = (songId) => {
    console.log('Unliking song:', songId);
  };

  const handleAddToPlaylist = (songId) => {
    console.log('Adding to playlist:', songId);
  };

  const handlePlayRecent = (itemId) => {
    console.log('Playing recent item:', itemId);
  };

  const handleDeleteDownload = (itemId) => {
    console.log('Deleting download:', itemId);
  };

  const handleEmptyStateAction = () => {
    if (activeTab === 'playlists') {
      handleCreatePlaylist();
    } else {
      navigate('/search-results');
    }
  };

  const filterData = (data) => {
    if (!searchQuery) return data;
    return data?.filter((item) =>
    item?.title?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
    item?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
    item?.artist?.toLowerCase()?.includes(searchQuery?.toLowerCase())
    );
  };

  const getSearchPlaceholder = () => {
    switch (activeTab) {
      case 'playlists':
        return 'Search playlists...';
      case 'liked':
        return 'Search liked songs...';
      case 'recent':
        return 'Search history...';
      case 'downloaded':
        return 'Search downloads...';
      default:
        return 'Search...';
    }
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex items-center justify-center py-24">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent 
              rounded-full animate-spin" />

            <p className="text-muted-foreground">Loading your library...</p>
          </div>
        </div>);

    }

    switch (activeTab) {
      case 'playlists':{
          const filteredPlaylists = filterData(mockPlaylists);
          if (filteredPlaylists?.length === 0) {
            return <EmptyState type="playlists" onAction={handleEmptyStateAction} />;
          }
          return (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 px-4 md:px-6 lg:px-8 py-6">
            {filteredPlaylists?.map((playlist) =>
              <PlaylistCard key={playlist?.id} playlist={playlist} />
              )}
          </div>);

        }

      case 'liked':{
          const filteredSongs = filterData(mockLikedSongs);
          if (filteredSongs?.length === 0) {
            return <EmptyState type="liked" onAction={handleEmptyStateAction} />;
          }
          return (
            <div className="px-4 md:px-6 lg:px-8 py-6">
            <div className="space-y-1">
              {filteredSongs?.map((song) =>
                <LikedSongItem
                  key={song?.id}
                  song={song}
                  onUnlike={handleUnlikeSong}
                  onAddToPlaylist={handleAddToPlaylist} />

                )}
            </div>
          </div>);

        }

      case 'recent':{
          const filteredRecent = filterData(mockRecentlyPlayed);
          if (filteredRecent?.length === 0) {
            return <EmptyState type="recent" onAction={handleEmptyStateAction} />;
          }
          return (
            <div className="px-4 md:px-6 lg:px-8 py-6">
            <div className="space-y-2">
              {filteredRecent?.map((item) =>
                <RecentlyPlayedItem
                  key={item?.id}
                  item={item}
                  onPlay={handlePlayRecent} />

                )}
            </div>
          </div>);

        }

      case 'downloaded':{
          const filteredDownloads = filterData(mockDownloaded);
          if (filteredDownloads?.length === 0) {
            return <EmptyState type="downloaded" onAction={handleEmptyStateAction} />;
          }
          return (
            <div className="px-4 md:px-6 lg:px-8 py-6">
            <div className="space-y-2">
              {filteredDownloads?.map((item) =>
                <DownloadedItem
                  key={item?.id}
                  item={item}
                  onDelete={handleDeleteDownload} />

                )}
            </div>
          </div>);

        }

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      
      <main className="lg:ml-60 pb-32 lg:pb-24">
        <LibraryTabs activeTab={activeTab} onTabChange={setActiveTab} />
        
        <LibraryHeader
          activeTab={activeTab}
          onCreatePlaylist={handleCreatePlaylist}
          onClearHistory={handleClearHistory}
          onSort={handleSort}
          sortBy={sortBy} />


        {(activeTab === 'playlists' || activeTab === 'liked') &&
        <LibrarySearch
          placeholder={getSearchPlaceholder()}
          onSearch={handleSearch} />

        }

        {renderContent()}
      </main>

      <MobileTabBar />
      <GlobalAudioPlayer />
    </div>);

};

export default Library;