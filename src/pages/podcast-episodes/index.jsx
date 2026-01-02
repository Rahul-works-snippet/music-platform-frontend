import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/navigation/Sidebar';
import MobileTabBar from '../../components/navigation/MobileTabBar';
import GlobalAudioPlayer from '../../components/audio/GlobalAudioPlayer';
import SearchInterface from '../../components/search/SearchInterface';
import PodcastHeader from './components/PodcastHeader';
import FilterControls from './components/FilterControls';
import EpisodeList from './components/EpisodeList';
import SubscriptionStats from './components/SubscriptionStats';

import Button from '../../components/ui/Button';

const PodcastEpisodes = () => {
  const navigate = useNavigate();
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [currentPlayingId, setCurrentPlayingId] = useState(null);
  const [viewMode, setViewMode] = useState('detailed');
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    status: 'all',
    duration: 'all',
    date: 'all',
    sort: 'newest'
  });

  const podcastData = {
    id: "tech-talk-daily",
    title: "Tech Talk Daily",
    author: "Sarah Mitchell & Team",
    artwork: "https://images.unsplash.com/photo-1621881319212-233c7a0e259c",
    artworkAlt: "Modern podcast studio setup with professional microphone and purple neon lighting creating tech atmosphere",
    description: "Your daily dose of technology news, insights, and interviews with industry leaders. We cover everything from artificial intelligence and machine learning to startup culture and digital transformation. Join us every weekday for in-depth discussions about the technologies shaping our future.\n\nHosted by Sarah Mitchell, a veteran tech journalist with over 15 years of experience covering Silicon Valley and the global tech ecosystem. Each episode brings you expert analysis, breaking news, and practical insights you can apply to your own tech journey.",
    lastUpdated: "December 24, 2025",
    episodeCount: 487,
    subscribers: "125K",
    categories: ["Technology", "Business", "Innovation", "AI & ML"]
  };

  const mockEpisodes = [
  {
    id: "ep-487",
    title: "The Future of AI Agents: Beyond ChatGPT",
    description: "Exploring the next generation of AI agents and their impact on productivity, creativity, and business operations. We discuss autonomous agents, multi-modal AI, and the ethical considerations of increasingly capable AI systems.",
    thumbnail: "https://img.rocket.new/generatedImages/rocket_gen_img_15b9cfc75-1764651774193.png",
    thumbnailAlt: "Futuristic AI neural network visualization with glowing blue and purple nodes representing artificial intelligence",
    publishDate: "2025-12-24T08:00:00",
    duration: 2580,
    isNew: true,
    isPlayed: false,
    isDownloaded: false,
    progress: 0
  },
  {
    id: "ep-486",
    title: "Startup Funding in 2025: What\'s Changed?",
    description: "A comprehensive look at the current venture capital landscape, emerging funding models, and strategies for founders navigating today's investment climate. Featuring insights from three successful founders and two VCs.",
    thumbnail: "https://images.unsplash.com/photo-1622676614630-a9109126264a",
    thumbnailAlt: "Business meeting with diverse entrepreneurs discussing startup funding around modern conference table",
    publishDate: "2025-12-23T08:00:00",
    duration: 3120,
    isNew: false,
    isPlayed: true,
    isDownloaded: true,
    progress: 100
  },
  {
    id: "ep-485",
    title: "Quantum Computing: From Theory to Practice",
    description: "Breaking down quantum computing concepts and exploring real-world applications that are emerging today. We speak with researchers at the forefront of quantum technology development.",
    thumbnail: "https://img.rocket.new/generatedImages/rocket_gen_img_17292fa0f-1766504110108.png",
    thumbnailAlt: "Abstract quantum computing visualization with glowing particles and wave patterns in blue and gold",
    publishDate: "2025-12-22T08:00:00",
    duration: 2940,
    isNew: false,
    isPlayed: true,
    isDownloaded: false,
    progress: 100
  },
  {
    id: "ep-484",
    title: "Cybersecurity Trends: Protecting Your Digital Assets",
    description: "Essential cybersecurity practices for individuals and businesses in 2025. We cover emerging threats, zero-trust architecture, and practical security measures everyone should implement.",
    thumbnail: "https://img.rocket.new/generatedImages/rocket_gen_img_18d1b5f69-1764669605749.png",
    thumbnailAlt: "Digital security concept with padlock icon and binary code on dark blue background representing cybersecurity",
    publishDate: "2025-12-21T08:00:00",
    duration: 2460,
    isNew: false,
    isPlayed: false,
    isDownloaded: true,
    progress: 45
  },
  {
    id: "ep-483",
    title: "The Metaverse Reality Check: Where Are We Now?",
    description: "An honest assessment of metaverse development, separating hype from reality. We examine successful implementations, failed experiments, and the actual future of virtual worlds.",
    thumbnail: "https://images.unsplash.com/photo-1652113902414-dde36499fb7a",
    thumbnailAlt: "Person wearing VR headset in futuristic environment with holographic displays and purple lighting",
    publishDate: "2025-12-20T08:00:00",
    duration: 3360,
    isNew: false,
    isPlayed: false,
    isDownloaded: false,
    progress: 0
  },
  {
    id: "ep-482",
    title: "Green Tech Revolution: Sustainable Innovation",
    description: "Exploring breakthrough technologies addressing climate change and environmental challenges. From carbon capture to renewable energy innovations, we cover the tech making a real difference.",
    thumbnail: "https://img.rocket.new/generatedImages/rocket_gen_img_1d43a3397-1766485128694.png",
    thumbnailAlt: "Solar panels and wind turbines in green field representing sustainable renewable energy technology",
    publishDate: "2025-12-19T08:00:00",
    duration: 2820,
    isNew: false,
    isPlayed: true,
    isDownloaded: false,
    progress: 100
  }];


  const subscriptionStats = {
    totalEpisodes: 487,
    playedEpisodes: 142,
    downloadedEpisodes: 38,
    totalDuration: "324h 15m"
  };

  const filterEpisodes = (episodes) => {
    let filtered = [...episodes];

    if (searchQuery?.trim()) {
      const query = searchQuery?.toLowerCase();
      filtered = filtered?.filter((ep) =>
      ep?.title?.toLowerCase()?.includes(query) ||
      ep?.description?.toLowerCase()?.includes(query)
      );
    }

    if (filters?.status !== 'all') {
      filtered = filtered?.filter((ep) => {
        if (filters?.status === 'played') return ep?.isPlayed;
        if (filters?.status === 'unplayed') return !ep?.isPlayed;
        if (filters?.status === 'in-progress') return ep?.progress > 0 && ep?.progress < 100;
        return true;
      });
    }

    if (filters?.duration !== 'all') {
      filtered = filtered?.filter((ep) => {
        const minutes = ep?.duration / 60;
        if (filters?.duration === 'short') return minutes < 30;
        if (filters?.duration === 'medium') return minutes >= 30 && minutes <= 60;
        if (filters?.duration === 'long') return minutes > 60;
        return true;
      });
    }

    if (filters?.date !== 'all') {
      const now = new Date();
      filtered = filtered?.filter((ep) => {
        const epDate = new Date(ep.publishDate);
        const diffTime = Math.abs(now - epDate);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (filters?.date === 'today') return diffDays === 0;
        if (filters?.date === 'week') return diffDays <= 7;
        if (filters?.date === 'month') return diffDays <= 30;
        if (filters?.date === 'year') return diffDays <= 365;
        return true;
      });
    }

    filtered?.sort((a, b) => {
      if (filters?.sort === 'newest') {
        return new Date(b.publishDate) - new Date(a.publishDate);
      }
      if (filters?.sort === 'oldest') {
        return new Date(a.publishDate) - new Date(b.publishDate);
      }
      if (filters?.sort === 'duration-asc') {
        return a?.duration - b?.duration;
      }
      if (filters?.sort === 'duration-desc') {
        return b?.duration - a?.duration;
      }
      return 0;
    });

    return filtered;
  };

  const handleSubscribe = () => {
    setIsSubscribed(!isSubscribed);
  };

  const handlePlay = (episode) => {
    if (currentPlayingId === episode?.id) {
      setCurrentPlayingId(null);
    } else {
      setCurrentPlayingId(episode?.id);
    }
  };

  const handleDownload = (episode) => {
    console.log('Downloading episode:', episode?.title);
  };

  const handleShare = (episode) => {
    console.log('Sharing episode:', episode?.title);
  };

  const handleFilterChange = (filterType, value) => {
    setFilters((prev) => ({
      ...prev,
      [filterType]: value
    }));
  };

  const handleClearFilters = () => {
    setFilters({
      status: 'all',
      duration: 'all',
      date: 'all',
      sort: 'newest'
    });
    setSearchQuery('');
  };

  const handleViewModeChange = () => {
    setViewMode((prev) => prev === 'detailed' ? 'compact' : 'detailed');
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const filteredEpisodes = filterEpisodes(mockEpisodes);

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <MobileTabBar />

      <main className="lg:ml-60 pb-24 lg:pb-32">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-8 lg:py-12">
          <div className="mb-6 md:mb-8 lg:mb-12">
            <Button
              variant="ghost"
              size="sm"
              iconName="ArrowLeft"
              iconPosition="left"
              onClick={() => navigate(-1)}
              className="mb-4">

              Back
            </Button>

            <PodcastHeader
              podcast={podcastData}
              isSubscribed={isSubscribed}
              onSubscribe={handleSubscribe} />

          </div>

          {isSubscribed &&
          <div className="mb-6 md:mb-8">
              <SubscriptionStats stats={subscriptionStats} />
            </div>
          }

          <div className="mb-6 md:mb-8">
            <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between mb-6">
              <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-foreground">
                All Episodes
              </h2>
              <div className="w-full lg:w-auto lg:max-w-md">
                <SearchInterface
                  onSearch={handleSearch}
                  placeholder="Search episodes..." />

              </div>
            </div>

            <FilterControls
              filters={filters}
              onFilterChange={handleFilterChange}
              onClearFilters={handleClearFilters}
              viewMode={viewMode}
              onViewModeChange={handleViewModeChange} />

          </div>

          <EpisodeList
            episodes={filteredEpisodes}
            onPlay={handlePlay}
            onDownload={handleDownload}
            onShare={handleShare}
            currentPlayingId={currentPlayingId}
            viewMode={viewMode} />

        </div>
      </main>

      <GlobalAudioPlayer />
    </div>);

};

export default PodcastEpisodes;