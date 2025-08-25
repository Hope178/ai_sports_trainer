import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const VideoPlayer = ({ 
  videoUrl, 
  onTimeUpdate, 
  currentTime = 0, 
  annotations = [], 
  showAnnotations = true 
}) => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [volume, setVolume] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [isLooping, setIsLooping] = useState(false);

  const playbackSpeeds = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 2];

  useEffect(() => {
    const video = videoRef?.current;
    if (!video) return;

    const handleLoadedMetadata = () => {
      setDuration(video?.duration);
    };

    const handleTimeUpdate = () => {
      onTimeUpdate?.(video?.currentTime);
    };

    video?.addEventListener('loadedmetadata', handleLoadedMetadata);
    video?.addEventListener('timeupdate', handleTimeUpdate);

    return () => {
      video?.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video?.removeEventListener('timeupdate', handleTimeUpdate);
    };
  }, [onTimeUpdate]);

  useEffect(() => {
    if (videoRef?.current) {
      videoRef.current.currentTime = currentTime;
    }
  }, [currentTime]);

  const togglePlay = () => {
    const video = videoRef?.current;
    if (!video) return;

    if (isPlaying) {
      video?.pause();
    } else {
      video?.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleSeek = (e) => {
    const video = videoRef?.current;
    if (!video) return;

    const rect = e?.currentTarget?.getBoundingClientRect();
    const clickX = e?.clientX - rect?.left;
    const newTime = (clickX / rect?.width) * duration;
    video.currentTime = newTime;
  };

  const skipFrame = (direction) => {
    const video = videoRef?.current;
    if (!video) return;

    const frameRate = 30; // Assuming 30fps
    const frameTime = 1 / frameRate;
    video.currentTime += direction * frameTime;
  };

  const changePlaybackRate = (rate) => {
    const video = videoRef?.current;
    if (!video) return;

    video.playbackRate = rate;
    setPlaybackRate(rate);
  };

  const toggleFullscreen = () => {
    const container = videoRef?.current?.parentElement;
    if (!container) return;

    if (!document.fullscreenElement) {
      container?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds?.toString()?.padStart(2, '0')}`;
  };

  return (
    <div className="relative bg-black rounded-lg overflow-hidden group">
      <video
        ref={videoRef}
        src={videoUrl}
        className="w-full h-auto max-h-[70vh] object-contain"
        loop={isLooping}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onMouseEnter={() => setShowControls(true)}
        onMouseLeave={() => setShowControls(false)}
      />
      {/* Annotations Overlay */}
      {showAnnotations && annotations?.length > 0 && (
        <div className="absolute inset-0 pointer-events-none">
          {annotations?.map((annotation, index) => (
            <div
              key={index}
              className="absolute border-2 border-accent rounded"
              style={{
                left: `${annotation?.x}%`,
                top: `${annotation?.y}%`,
                width: `${annotation?.width}%`,
                height: `${annotation?.height}%`,
              }}
            >
              <div className="absolute -top-6 left-0 bg-accent text-accent-foreground text-xs px-2 py-1 rounded">
                {annotation?.label}
              </div>
            </div>
          ))}
        </div>
      )}
      {/* Controls */}
      <div className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 transition-opacity duration-300 ${showControls ? 'opacity-100' : 'opacity-0'}`}>
        {/* Progress Bar */}
        <div 
          className="w-full h-2 bg-white/20 rounded-full mb-4 cursor-pointer"
          onClick={handleSeek}
        >
          <div 
            className="h-full bg-primary rounded-full"
            style={{ width: `${(currentTime / duration) * 100}%` }}
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {/* Frame Controls */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => skipFrame(-1)}
              className="text-white hover:bg-white/20"
            >
              <Icon name="SkipBack" size={16} />
            </Button>

            {/* Play/Pause */}
            <Button
              variant="ghost"
              size="icon"
              onClick={togglePlay}
              className="text-white hover:bg-white/20"
            >
              <Icon name={isPlaying ? "Pause" : "Play"} size={20} />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => skipFrame(1)}
              className="text-white hover:bg-white/20"
            >
              <Icon name="SkipForward" size={16} />
            </Button>

            {/* Loop Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsLooping(!isLooping)}
              className={`text-white hover:bg-white/20 ${isLooping ? 'bg-white/20' : ''}`}
            >
              <Icon name="Repeat" size={16} />
            </Button>

            {/* Time Display */}
            <span className="text-white text-sm">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>

          <div className="flex items-center space-x-2">
            {/* Playback Speed */}
            <div className="relative group/speed">
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/20"
              >
                {playbackRate}x
              </Button>
              <div className="absolute bottom-full right-0 mb-2 bg-black/90 rounded-lg p-2 opacity-0 group-hover/speed:opacity-100 transition-opacity">
                <div className="flex flex-col space-y-1">
                  {playbackSpeeds?.map((speed) => (
                    <button
                      key={speed}
                      onClick={() => changePlaybackRate(speed)}
                      className={`text-white text-sm px-2 py-1 rounded hover:bg-white/20 ${
                        playbackRate === speed ? 'bg-white/20' : ''
                      }`}
                    >
                      {speed}x
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Volume */}
            <div className="flex items-center space-x-2">
              <Icon name="Volume2" size={16} className="text-white" />
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={volume}
                onChange={(e) => {
                  const newVolume = parseFloat(e?.target?.value);
                  setVolume(newVolume);
                  if (videoRef?.current) {
                    videoRef.current.volume = newVolume;
                  }
                }}
                className="w-16 accent-primary"
              />
            </div>

            {/* Fullscreen */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleFullscreen}
              className="text-white hover:bg-white/20"
            >
              <Icon name={isFullscreen ? "Minimize" : "Maximize"} size={16} />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;