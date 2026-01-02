import React, { useState, useRef, useEffect } from 'react';
import Icon from '../AppIcon';
import Image from '../AppImage';

const GlobalAudioPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef(null);

  const currentTrack = {
    title: 'Midnight Dreams',
    artist: 'Aurora Waves',
    album: 'Celestial Sounds',
    albumArt: '/assets/images/album-placeholder.jpg',
    audioSrc: '/assets/audio/sample-track.mp3'
  };

  useEffect(() => {
    const audio = audioRef?.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio?.currentTime);
    const updateDuration = () => setDuration(audio?.duration);

    audio?.addEventListener('timeupdate', updateTime);
    audio?.addEventListener('loadedmetadata', updateDuration);

    return () => {
      audio?.removeEventListener('timeupdate', updateTime);
      audio?.removeEventListener('loadedmetadata', updateDuration);
    };
  }, []);

  const togglePlayPause = () => {
    const audio = audioRef?.current;
    if (!audio) return;

    if (isPlaying) {
      audio?.pause();
    } else {
      audio?.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleProgressChange = (e) => {
    const audio = audioRef?.current;
    if (!audio) return;

    const newTime = parseFloat(e?.target?.value);
    audio.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const handleVolumeChange = (e) => {
    const audio = audioRef?.current;
    if (!audio) return;

    const newVolume = parseFloat(e?.target?.value);
    audio.volume = newVolume;
    setVolume(newVolume);
    setIsMuted(newVolume === 0);
  };

  const toggleMute = () => {
    const audio = audioRef?.current;
    if (!audio) return;

    if (isMuted) {
      audio.volume = volume || 0.7;
      setIsMuted(false);
    } else {
      audio.volume = 0;
      setIsMuted(true);
    }
  };

  const skipBackward = () => {
    const audio = audioRef?.current;
    if (!audio) return;
    audio.currentTime = Math.max(0, audio?.currentTime - 10);
  };

  const skipForward = () => {
    const audio = audioRef?.current;
    if (!audio) return;
    audio.currentTime = Math.min(duration, audio?.currentTime + 10);
  };

  const formatTime = (time) => {
    if (isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds?.toString()?.padStart(2, '0')}`;
  };

  return (
    <div className="audio-player">
      <audio ref={audioRef} src={currentTrack?.audioSrc} />
      <div className="audio-player-content">
        <div className="audio-player-track-info">
          <div className="audio-player-album-art">
            <Image
              src={currentTrack?.albumArt}
              alt={`${currentTrack?.album} album art`}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-semibold text-foreground truncate">
              {currentTrack?.title}
            </h3>
            <p className="text-xs text-muted-foreground truncate">
              {currentTrack?.artist}
            </p>
          </div>
          <button
            className="audio-player-button flex-shrink-0"
            aria-label="Add to favorites"
          >
            <Icon name="Heart" size={20} />
          </button>
        </div>

        <div className="flex flex-col items-center gap-2 flex-1 max-w-2xl">
          <div className="audio-player-controls">
            <button
              className="audio-player-button hidden sm:flex"
              aria-label="Shuffle"
            >
              <Icon name="Shuffle" size={20} />
            </button>
            <button
              onClick={skipBackward}
              className="audio-player-button"
              aria-label="Skip backward 10 seconds"
            >
              <Icon name="SkipBack" size={20} />
            </button>
            <button
              onClick={togglePlayPause}
              className="audio-player-button-primary"
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              <Icon name={isPlaying ? 'Pause' : 'Play'} size={24} />
            </button>
            <button
              onClick={skipForward}
              className="audio-player-button"
              aria-label="Skip forward 10 seconds"
            >
              <Icon name="SkipForward" size={20} />
            </button>
            <button
              className="audio-player-button hidden sm:flex"
              aria-label="Repeat"
            >
              <Icon name="Repeat" size={20} />
            </button>
          </div>

          <div className="flex items-center gap-3 w-full">
            <span className="text-xs text-muted-foreground mono min-w-10 text-right">
              {formatTime(currentTime)}
            </span>
            <input
              type="range"
              min="0"
              max={duration || 0}
              value={currentTime}
              onChange={handleProgressChange}
              className="flex-1 h-1 bg-muted rounded-full appearance-none cursor-pointer
                [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 
                [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full 
                [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:cursor-pointer
                [&::-moz-range-thumb]:w-3 [&::-moz-range-thumb]:h-3 
                [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-primary 
                [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:cursor-pointer"
              aria-label="Playback progress"
            />
            <span className="text-xs text-muted-foreground mono min-w-10">
              {formatTime(duration)}
            </span>
          </div>
        </div>

        <div className="audio-player-volume">
          <button
            onClick={toggleMute}
            className="audio-player-button"
            aria-label={isMuted ? 'Unmute' : 'Mute'}
          >
            <Icon
              name={isMuted ? 'VolumeX' : volume > 0.5 ? 'Volume2' : 'Volume1'}
              size={20}
            />
          </button>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={isMuted ? 0 : volume}
            onChange={handleVolumeChange}
            className="w-24 h-1 bg-muted rounded-full appearance-none cursor-pointer
              [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 
              [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full 
              [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:cursor-pointer
              [&::-moz-range-thumb]:w-3 [&::-moz-range-thumb]:h-3 
              [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-primary 
              [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:cursor-pointer"
            aria-label="Volume control"
          />
        </div>
      </div>
    </div>
  );
};

export default GlobalAudioPlayer;