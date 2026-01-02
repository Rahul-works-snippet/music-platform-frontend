import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Sidebar from '../../components/navigation/Sidebar';
import MobileTabBar from '../../components/navigation/MobileTabBar';
import GlobalAudioPlayer from '../../components/audio/GlobalAudioPlayer';
import SearchInterface from '../../components/search/SearchInterface';
import AuthGuard from '../../components/auth/AuthGuard';
import SearchFilters from './components/SearchFilters';
import SearchTabs from './components/SearchTabs';
import SearchResultsGrid from './components/SearchResultsGrid';

import Button from '../../components/ui/Button';

const SearchResults = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams?.get('q') || '');
  const [activeTab, setActiveTab] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    genre: '',
    duration: '',
    releaseDate: '',
    popularity: 'relevance'
  });
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState([]);

  // Mock search results data
  const mockResults = [
  // Tracks
  {
    id: 'track-1',
    type: 'track',
    title: 'Midnight Dreams',
    artist: 'Aurora Waves',
    album: 'Celestial Sounds',
    duration: 245,
    albumArt: "https://img.rocket.new/generatedImages/rocket_gen_img_14def6d18-1766460176579.png",
    albumArtAlt: 'Abstract purple and blue swirling patterns representing celestial sounds album cover',
    isFavorited: false,
    genre: 'electronic'
  },
  {
    id: 'track-2',
    type: 'track',
    title: 'Ocean Breeze',
    artist: 'Coastal Vibes',
    album: 'Summer Waves',
    duration: 198,
    albumArt: "https://images.unsplash.com/photo-1712938361902-7fd3df0ad804",
    albumArtAlt: 'Serene ocean waves with golden sunset reflecting on water surface for summer album',
    isFavorited: true,
    genre: 'pop'
  },
  {
    id: 'track-3',
    type: 'track',
    title: 'Urban Nights',
    artist: 'City Lights',
    album: 'Metropolitan',
    duration: 267,
    albumArt: "https://images.unsplash.com/photo-1595294954288-2542bade14f5",
    albumArtAlt: 'Vibrant city skyline at night with neon lights and urban architecture for metropolitan album',
    isFavorited: false,
    genre: 'hip-hop'
  },
  // Albums
  {
    id: 'album-1',
    type: 'album',
    title: 'Celestial Sounds',
    artist: 'Aurora Waves',
    year: 2024,
    trackCount: 12,
    coverImage: "https://img.rocket.new/generatedImages/rocket_gen_img_14def6d18-1766460176579.png",
    coverImageAlt: 'Abstract purple and blue swirling patterns representing celestial sounds album cover',
    genre: 'electronic'
  },
  {
    id: 'album-2',
    type: 'album',
    title: 'Jazz Essentials',
    artist: 'Miles Davis',
    year: 2023,
    trackCount: 15,
    coverImage: "https://images.unsplash.com/photo-1675762915150-da80b75a079c",
    coverImageAlt: 'Classic jazz trumpet with warm golden lighting and vintage aesthetic for jazz essentials album',
    genre: 'jazz'
  },
  // Podcasts
  {
    id: 'podcast-1',
    type: 'podcast',
    title: 'The Future of AI in Music Production',
    host: 'Sarah Chen',
    showName: 'Tech Talk Daily',
    description: 'Exploring how artificial intelligence is revolutionizing music creation, from composition to mastering, and what it means for artists and producers.',
    duration: 2847,
    publishDate: '2024-12-20',
    playCount: 15420,
    coverImage: "https://images.unsplash.com/photo-1587522384446-64daf3e2689a",
    coverImageAlt: 'Modern recording studio with AI interface displays and music production equipment for tech podcast',
    isSubscribed: false
  },
  {
    id: 'podcast-2',
    type: 'podcast',
    title: 'Building Your First Home Studio',
    host: 'Marcus Johnson',
    showName: 'Producer\'s Corner',
    description: 'A comprehensive guide to setting up a professional home recording studio on any budget, covering equipment, acoustics, and workflow optimization.',
    duration: 3156,
    publishDate: '2024-12-18',
    playCount: 8932,
    coverImage: "https://images.unsplash.com/photo-1575812459029-6c8225481451",
    coverImageAlt: 'Cozy home recording studio setup with microphone, monitors, and acoustic treatment panels',
    isSubscribed: true
  },
  // Artists
  {
    id: 'artist-1',
    type: 'artist',
    name: 'Aurora Waves',
    genre: 'Electronic',
    followers: 1250000,
    isVerified: true,
    isFollowing: false,
    profileImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1635f5cfb-1763297836993.png",
    profileImageAlt: 'Professional portrait of electronic music artist Aurora Waves with ethereal lighting and modern aesthetic'
  },
  {
    id: 'artist-2',
    type: 'artist',
    name: 'Coastal Vibes',
    genre: 'Pop',
    followers: 890000,
    isVerified: true,
    isFollowing: true,
    profileImage: "https://img.rocket.new/generatedImages/rocket_gen_img_18050294e-1766644001800.png",
    profileImageAlt: 'Relaxed portrait of pop artist Coastal Vibes with beach-inspired styling and natural lighting'
  },
  // Playlists
  {
    id: 'playlist-1',
    type: 'playlist',
    name: 'Chill Electronic Vibes',
    description: 'Perfect background music for work, study, or relaxation with smooth electronic beats and ambient soundscapes.',
    creator: 'StreamFlow Editorial',
    trackCount: 45,
    totalDuration: 10800,
    playCount: 234567,
    coverImage: "https://images.unsplash.com/photo-1730453587526-532c6c3d7c6f",
    coverImageAlt: 'Minimalist geometric design with soft purple and blue gradients for chill electronic playlist cover',
    isFollowing: false
  },
  {
    id: 'playlist-2',
    type: 'playlist',
    name: 'Summer Hits 2024',
    description: 'The hottest tracks of the summer featuring pop, indie, and electronic music that defined the season.',
    creator: 'Music Curator',
    trackCount: 32,
    totalDuration: 7920,
    playCount: 567890,
    coverImage: "https://images.unsplash.com/photo-1623313298785-c8512e0a228c",
    coverImageAlt: 'Bright summer beach scene with palm trees and vibrant sunset colors for summer hits playlist',
    isFollowing: true
  }];


  const [filteredResults, setFilteredResults] = useState(mockResults);

  // Calculate result counts for tabs
  const resultCounts = {
    all: filteredResults?.length,
    music: filteredResults?.filter((item) => item?.type === 'track' || item?.type === 'album')?.length,
    podcasts: filteredResults?.filter((item) => item?.type === 'podcast')?.length,
    playlists: filteredResults?.filter((item) => item?.type === 'playlist')?.length,
    artists: filteredResults?.filter((item) => item?.type === 'artist')?.length
  };

  // Handle search
  const handleSearch = (query) => {
    setSearchQuery(query);
    setSearchParams({ q: query });
    performSearch(query, filters);
  };

  // Perform search with filters
  const performSearch = (query, currentFilters) => {
    setIsLoading(true);

    // Simulate API call delay
    setTimeout(() => {
      let filtered = mockResults;

      // Filter by search query
      if (query?.trim()) {
        const searchTerm = query?.toLowerCase();
        filtered = filtered?.filter((item) => {
          switch (item?.type) {
            case 'track':
              return item?.title?.toLowerCase()?.includes(searchTerm) ||
              item?.artist?.toLowerCase()?.includes(searchTerm) ||
              item?.album?.toLowerCase()?.includes(searchTerm);
            case 'album':
              return item?.title?.toLowerCase()?.includes(searchTerm) ||
              item?.artist?.toLowerCase()?.includes(searchTerm);
            case 'podcast':
              return item?.title?.toLowerCase()?.includes(searchTerm) ||
              item?.host?.toLowerCase()?.includes(searchTerm) ||
              item?.showName?.toLowerCase()?.includes(searchTerm) ||
              item?.description?.toLowerCase()?.includes(searchTerm);
            case 'artist':
              return item?.name?.toLowerCase()?.includes(searchTerm) ||
              item?.genre?.toLowerCase()?.includes(searchTerm);
            case 'playlist':
              return item?.name?.toLowerCase()?.includes(searchTerm) ||
              item?.description?.toLowerCase()?.includes(searchTerm) ||
              item?.creator?.toLowerCase()?.includes(searchTerm);
            default:
              return false;
          }
        });
      }

      // Apply filters
      if (currentFilters?.genre) {
        filtered = filtered?.filter((item) =>
        item?.genre && item?.genre?.toLowerCase() === currentFilters?.genre?.toLowerCase()
        );
      }

      if (currentFilters?.duration) {
        filtered = filtered?.filter((item) => {
          if (!item?.duration) return true;
          switch (currentFilters?.duration) {
            case 'short':
              return item?.duration < 180;
            case 'medium':
              return item?.duration >= 180 && item?.duration <= 360;
            case 'long':
              return item?.duration > 360;
            default:
              return true;
          }
        });
      }

      // Sort by popularity
      if (currentFilters?.popularity !== 'relevance') {
        filtered?.sort((a, b) => {
          switch (currentFilters?.popularity) {
            case 'popular':
              return (b?.playCount || b?.followers || 0) - (a?.playCount || a?.followers || 0);
            case 'recent':
              return new Date(b.publishDate || b.year || 0) - new Date(a.publishDate || a.year || 0);
            case 'alphabetical':
              const aName = a?.title || a?.name || '';
              const bName = b?.title || b?.name || '';
              return aName?.localeCompare(bName);
            case 'duration':
              return (b?.duration || 0) - (a?.duration || 0);
            default:
              return 0;
          }
        });
      }

      setFilteredResults(filtered);
      setIsLoading(false);
    }, 500);
  };

  // Handle filter changes
  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    performSearch(searchQuery, newFilters);
  };

  // Handle play action
  const handlePlay = (item) => {
    console.log('Playing:', item);
    // Integration with global audio player would happen here
  };

  // Handle playlist addition
  const handleAddToPlaylist = (track) => {
    console.log('Adding to playlist:', track);
    // Show playlist selection modal
  };

  // Handle favorite toggle
  const handleToggleFavorite = (track) => {
    console.log('Toggling favorite:', track);
    // Update favorite status
  };

  // Handle subscription
  const handleSubscribe = (podcast) => {
    console.log('Subscribing to:', podcast);
    // Update subscription status
  };

  // Handle follow
  const handleFollow = (item) => {
    console.log('Following:', item);
    // Update follow status
  };

  // Initialize search from URL params
  useEffect(() => {
    const query = searchParams?.get('q');
    if (query) {
      setSearchQuery(query);
      performSearch(query, filters);
    }
  }, []);

  return (
    <AuthGuard>
      <div className="min-h-screen bg-background">
        <Sidebar />
        <MobileTabBar />
        
        <main className="lg:ml-60 pb-20 lg:pb-20">
          <div className="p-4 md:p-6 lg:p-8">
            {/* Header Section */}
            <div className="mb-6 md:mb-8">
              <div className="flex flex-col lg:flex-row lg:items-center gap-4 mb-6">
                <div className="flex-1">
                  <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-2">
                    Search Results
                  </h1>
                  {searchQuery &&
                  <p className="text-muted-foreground text-sm md:text-base">
                      Showing results for "{searchQuery}" • {resultCounts?.all} results found
                    </p>
                  }
                </div>
                
                <Button
                  variant="outline"
                  onClick={() => setShowFilters(!showFilters)}
                  iconName="Filter"
                  iconPosition="left"
                  className="lg:w-auto">

                  Filters
                  {(filters?.genre || filters?.duration || filters?.releaseDate || filters?.popularity !== 'relevance') &&
                  <span className="ml-2 w-2 h-2 bg-primary rounded-full" />
                  }
                </Button>
              </div>

              {/* Search Interface */}
              <div className="mb-6">
                <SearchInterface
                  onSearch={handleSearch}
                  placeholder="Search for songs, artists, albums, or podcasts..." />

              </div>

              {/* Filters */}
              <SearchFilters
                onFiltersChange={handleFiltersChange}
                isVisible={showFilters}
                onToggle={() => setShowFilters(!showFilters)} />

            </div>

            {/* Content Section */}
            <div className="space-y-6">
              {/* Search Tabs */}
              <SearchTabs
                activeTab={activeTab}
                onTabChange={setActiveTab}
                resultCounts={resultCounts} />


              {/* Loading State */}
              {isLoading &&
              <div className="flex items-center justify-center py-12">
                  <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-primary border-t-transparent 
                      rounded-full animate-spin" />

                    <p className="text-muted-foreground">Searching...</p>
                  </div>
                </div>
              }

              {/* Results Grid */}
              {!isLoading &&
              <SearchResultsGrid
                results={filteredResults}
                activeTab={activeTab}
                onPlay={handlePlay}
                onAddToPlaylist={handleAddToPlaylist}
                onToggleFavorite={handleToggleFavorite}
                onSubscribe={handleSubscribe}
                onFollow={handleFollow} />

              }
            </div>
          </div>
        </main>

        <GlobalAudioPlayer />
      </div>
    </AuthGuard>);

};

export default SearchResults;