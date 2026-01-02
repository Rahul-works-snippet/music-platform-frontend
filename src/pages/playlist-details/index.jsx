import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/navigation/Sidebar';
import MobileTabBar from '../../components/navigation/MobileTabBar';
import GlobalAudioPlayer from '../../components/audio/GlobalAudioPlayer';
import PlaylistHeader from './components/PlaylistHeader';
import TrackListHeader from './components/TrackListHeader';
import TrackListItem from './components/TrackListItem';
import SearchFilterBar from './components/SearchFilterBar';
import EmptyPlaylistState from './components/EmptyPlaylistState';

const PlaylistDetails = () => {
  const navigate = useNavigate();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [currentPlayingId, setCurrentPlayingId] = useState(null);
  const [selectedTracks, setSelectedTracks] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('dateAdded');

  const [playlistData, setPlaylistData] = useState({
    id: 'pl-001',
    title: 'Midnight Vibes',
    description: 'Perfect collection of chill tracks for late night listening sessions. Curated with love for those peaceful moments.',
    coverImage: "https://images.unsplash.com/photo-1733925609152-f635d6f294b7",
    coverImageAlt: 'Dark purple and blue gradient abstract artwork with glowing neon lights creating ambient atmosphere',
    creator: 'Music Lover',
    creatorAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_130f98b20-1763296361147.png",
    creatorAvatarAlt: 'Professional headshot of young man with short brown hair wearing casual blue shirt',
    trackCount: 24,
    totalDuration: '1h 42m',
    privacy: 'public',
    tracks: [
    {
      id: 'tr-001',
      title: 'Midnight Dreams',
      artist: 'Aurora Waves',
      album: 'Celestial Sounds',
      albumArt: "https://images.unsplash.com/photo-1712138713891-9f5e0bd4aed5",
      albumArtAlt: 'Vintage vinyl record player with warm orange lighting on wooden surface',
      duration: 245,
      dateAdded: '2025-12-20T10:30:00',
      isFavorite: true
    },
    {
      id: 'tr-002',
      title: 'Neon Lights',
      artist: 'Electric Dreams',
      album: 'Synthwave Collection',
      albumArt: "https://images.unsplash.com/photo-1688439258370-b306c97dfdeb",
      albumArtAlt: 'Colorful neon lights reflecting on wet city street at night with purple and pink hues',
      duration: 198,
      dateAdded: '2025-12-19T15:45:00',
      isFavorite: false
    },
    {
      id: 'tr-003',
      title: 'Ocean Breeze',
      artist: 'Coastal Harmony',
      album: 'Seaside Melodies',
      albumArt: "https://images.unsplash.com/photo-1633521422843-5c12c21a9739",
      albumArtAlt: 'Serene ocean waves at sunset with golden light reflecting on calm blue water',
      duration: 312,
      dateAdded: '2025-12-18T09:20:00',
      isFavorite: true
    },
    {
      id: 'tr-004',
      title: 'Urban Jungle',
      artist: 'City Beats',
      album: 'Metropolitan Sounds',
      albumArt: "https://images.unsplash.com/photo-1679379886920-25f131284c2e",
      albumArtAlt: 'Modern city skyline at dusk with illuminated skyscrapers against purple twilight sky',
      duration: 267,
      dateAdded: '2025-12-17T18:10:00',
      isFavorite: false
    },
    {
      id: 'tr-005',
      title: 'Starlight Symphony',
      artist: 'Cosmic Orchestra',
      album: 'Galactic Harmonies',
      albumArt: "https://images.unsplash.com/photo-1724511762687-bab32f0ef849",
      albumArtAlt: 'Stunning night sky filled with countless stars and milky way galaxy over dark mountain silhouette',
      duration: 289,
      dateAdded: '2025-12-16T12:30:00',
      isFavorite: true
    },
    {
      id: 'tr-006',
      title: 'Desert Mirage',
      artist: 'Sahara Sounds',
      album: 'Dunes & Dreams',
      albumArt: "https://images.unsplash.com/photo-1633888980727-1add22cd31ee",
      albumArtAlt: 'Golden sand dunes in vast desert landscape with warm sunset light creating dramatic shadows',
      duration: 234,
      dateAdded: '2025-12-15T08:45:00',
      isFavorite: false
    },
    {
      id: 'tr-007',
      title: 'Forest Whispers',
      artist: 'Nature\'s Echo',
      album: 'Woodland Tales',
      albumArt: "https://images.unsplash.com/photo-1596625073826-fe4eefd409e5",
      albumArtAlt: 'Lush green forest with sunlight filtering through tall trees creating mystical atmosphere',
      duration: 301,
      dateAdded: '2025-12-14T16:20:00',
      isFavorite: true
    },
    {
      id: 'tr-008',
      title: 'Tokyo Nights',
      artist: 'Asian Fusion',
      album: 'Eastern Vibes',
      albumArt: "https://images.unsplash.com/photo-1680970228232-fdbdb00909d0",
      albumArtAlt: 'Vibrant Tokyo street at night with colorful neon signs and bustling crowd in rain',
      duration: 256,
      dateAdded: '2025-12-13T11:15:00',
      isFavorite: false
    }]

  });

  const [filteredTracks, setFilteredTracks] = useState(playlistData?.tracks);

  useEffect(() => {
    let result = [...playlistData?.tracks];

    if (searchQuery?.trim()) {
      const query = searchQuery?.toLowerCase();
      result = result?.filter((track) =>
      track?.title?.toLowerCase()?.includes(query) ||
      track?.artist?.toLowerCase()?.includes(query) ||
      track?.album?.toLowerCase()?.includes(query)
      );
    }

    result?.sort((a, b) => {
      switch (sortBy) {
        case 'title':
          return a?.title?.localeCompare(b?.title);
        case 'artist':
          return a?.artist?.localeCompare(b?.artist);
        case 'album':
          return a?.album?.localeCompare(b?.album);
        case 'duration':
          return a?.duration - b?.duration;
        case 'dateAdded':
        default:
          return new Date(b.dateAdded) - new Date(a.dateAdded);
      }
    });

    setFilteredTracks(result);
  }, [searchQuery, sortBy, playlistData?.tracks]);

  const handlePlayAll = () => {
    if (filteredTracks?.length > 0) {
      setCurrentPlayingId(filteredTracks?.[0]?.id);
    }
  };

  const handleShuffle = () => {
    if (filteredTracks?.length > 0) {
      const randomIndex = Math.floor(Math.random() * filteredTracks?.length);
      setCurrentPlayingId(filteredTracks?.[randomIndex]?.id);
    }
  };

  const handlePlayTrack = (trackId) => {
    setCurrentPlayingId(currentPlayingId === trackId ? null : trackId);
  };

  const handleToggleFavorite = (trackId) => {
    setPlaylistData((prev) => ({
      ...prev,
      tracks: prev?.tracks?.map((track) =>
      track?.id === trackId ? { ...track, isFavorite: !track?.isFavorite } : track
      )
    }));
  };

  const handleRemoveTrack = (trackId) => {
    setPlaylistData((prev) => ({
      ...prev,
      tracks: prev?.tracks?.filter((track) => track?.id !== trackId),
      trackCount: prev?.trackCount - 1
    }));
    setSelectedTracks((prev) => prev?.filter((id) => id !== trackId));
  };

  const handleToggleSelect = (trackId) => {
    setSelectedTracks((prev) =>
    prev?.includes(trackId) ?
    prev?.filter((id) => id !== trackId) :
    [...prev, trackId]
    );
  };

  const handleToggleSelectAll = () => {
    if (selectedTracks?.length === filteredTracks?.length) {
      setSelectedTracks([]);
    } else {
      setSelectedTracks(filteredTracks?.map((track) => track?.id));
    }
  };

  const handleRemoveSelected = () => {
    setPlaylistData((prev) => ({
      ...prev,
      tracks: prev?.tracks?.filter((track) => !selectedTracks?.includes(track?.id)),
      trackCount: prev?.trackCount - selectedTracks?.length
    }));
    setSelectedTracks([]);
  };

  const handleEditPlaylist = (updates) => {
    setPlaylistData((prev) => ({
      ...prev,
      ...updates
    }));
  };

  const handleAddToPlaylist = () => {
    console.log('Add to playlist functionality');
  };

  const handleAddSongs = () => {
    navigate('/search-results');
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar isCollapsed={isSidebarCollapsed} />
      <main className="lg:ml-60 pb-32 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-8 lg:py-12">
          <PlaylistHeader
            playlist={playlistData}
            onEdit={handleEditPlaylist}
            onPlayAll={handlePlayAll}
            onShuffle={handleShuffle} />


          <div className="mt-6 md:mt-8 lg:mt-12 space-y-4">
            <SearchFilterBar
              onSearch={setSearchQuery}
              onFilter={setSortBy} />


            {filteredTracks?.length === 0 ?
            <EmptyPlaylistState onAddSongs={handleAddSongs} /> :

            <div className="bg-card border border-border rounded-lg overflow-hidden">
                <TrackListHeader
                allSelected={selectedTracks?.length === filteredTracks?.length && filteredTracks?.length > 0}
                onToggleSelectAll={handleToggleSelectAll}
                selectedCount={selectedTracks?.length}
                onRemoveSelected={handleRemoveSelected}
                onAddSelectedToPlaylist={handleAddToPlaylist} />


                <div className="space-y-1 p-2 lg:p-0">
                  {filteredTracks?.map((track, index) =>
                <TrackListItem
                  key={track?.id}
                  track={track}
                  index={index}
                  isPlaying={currentPlayingId === track?.id}
                  onPlay={() => handlePlayTrack(track?.id)}
                  onToggleFavorite={() => handleToggleFavorite(track?.id)}
                  onRemove={() => handleRemoveTrack(track?.id)}
                  onAddToPlaylist={handleAddToPlaylist}
                  isSelected={selectedTracks?.includes(track?.id)}
                  onToggleSelect={() => handleToggleSelect(track?.id)} />

                )}
                </div>
              </div>
            }
          </div>
        </div>
      </main>
      <MobileTabBar />
      <GlobalAudioPlayer />
    </div>);

};

export default PlaylistDetails;