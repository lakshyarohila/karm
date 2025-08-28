import { useState, useRef, useEffect } from 'react';

const BackgroundMusic = ({ src, volume = 0.3, autoPlay = true }) => {
  const [isPlaying, setIsPlaying] = useState(false); // Start as false, will update when autoplay succeeds
  const [isMuted, setIsMuted] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [autoPlayFailed, setAutoPlayFailed] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = volume;
      audio.loop = true;
      
      // Event listeners for audio loading
      const handleCanPlayThrough = () => {
        setIsLoaded(true);
        // Try auto play when audio is ready and autoPlay is true
        if (autoPlay && !autoPlayFailed) {
          attemptAutoPlay();
        }
      };

      const handleLoadedData = () => {
        setIsLoaded(true);
      };

      // Listen for user interactions to enable autoplay
      const enableAutoPlayOnInteraction = () => {
        if (autoPlay && autoPlayFailed && !isPlaying) {
          attemptAutoPlay();
          // Remove listeners after first interaction
          document.removeEventListener('click', enableAutoPlayOnInteraction);
          document.removeEventListener('keydown', enableAutoPlayOnInteraction);
          document.removeEventListener('touchstart', enableAutoPlayOnInteraction);
        }
      };

      audio.addEventListener('canplaythrough', handleCanPlayThrough);
      audio.addEventListener('loadeddata', handleLoadedData);
      
      // Add interaction listeners for autoplay fallback
      document.addEventListener('click', enableAutoPlayOnInteraction);
      document.addEventListener('keydown', enableAutoPlayOnInteraction);
      document.addEventListener('touchstart', enableAutoPlayOnInteraction);
      
      // Try to load the audio
      audio.load();

      return () => {
        audio.removeEventListener('canplaythrough', handleCanPlayThrough);
        audio.removeEventListener('loadeddata', handleLoadedData);
        document.removeEventListener('click', enableAutoPlayOnInteraction);
        document.removeEventListener('keydown', enableAutoPlayOnInteraction);
        document.removeEventListener('touchstart', enableAutoPlayOnInteraction);
      };
    }
  }, [volume, autoPlay, autoPlayFailed, isPlaying]);

  const attemptAutoPlay = async () => {
    try {
      if (audioRef.current && isLoaded) {
        await audioRef.current.play();
        setIsPlaying(true);
        setAutoPlayFailed(false);
        setShowPrompt(false);
      }
    } catch (error) {
      console.log('Autoplay failed:', error);
      setAutoPlayFailed(true);
      setIsPlaying(false);
      // Show prompt for 5 seconds
      setShowPrompt(true);
      setTimeout(() => setShowPrompt(false), 5000);
    }
  };

  const playMusic = async () => {
    try {
      if (audioRef.current && isLoaded) {
        await audioRef.current.play();
        setIsPlaying(true);
      }
    } catch (error) {
      console.log('Audio play failed:', error);
      // Handle autoplay policy restrictions - some browsers block autoplay
      setIsPlaying(false);
    }
  };

  const pauseMusic = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  const stopMusic = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0; // Reset to beginning
      setIsPlaying(false);
    }
  };

  const toggleMusic = () => {
    if (isPlaying) {
      pauseMusic();
    } else {
      playMusic();
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (audio) {
      audio.muted = !audio.muted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <>
      <audio ref={audioRef} preload="auto">
        <source src={src} type="audio/mpeg" />
        <source src={src} type="audio/wav" />
        <source src={src} type="audio/ogg" />
        Your browser does not support the audio element.
      </audio>
      
      {/* Music Controls - Fixed position */}
      <div className="fixed bottom-4 right-4 z-50 flex gap-2">
        {/* Main play/pause button */}
        <button
          onClick={toggleMusic}
          className="p-3 bg-granthRed/80 text-white rounded-full hover:bg-granthRed transition-all shadow-lg backdrop-blur-sm"
          title={isPlaying ? "Pause Music" : "Play Music"}
          disabled={!isLoaded}
        >
          {isPlaying ? "⏸️" : "🎵"}
        </button>
        
        {/* Stop button - only show when playing */}
        {isPlaying && (
          <button
            onClick={stopMusic}
            className="p-3 bg-red-600/80 text-white rounded-full hover:bg-red-600 transition-all shadow-lg backdrop-blur-sm"
            title="Stop Music"
          >
            ⏹️
          </button>
        )}
        
        {/* Mute button */}
        <button
          onClick={toggleMute}
          className="p-3 bg-granthRed/80 text-white rounded-full hover:bg-granthRed transition-all shadow-lg backdrop-blur-sm"
          title={isMuted ? "Unmute" : "Mute"}
          disabled={!isLoaded}
        >
          {isMuted ? "🔇" : "🔊"}
        </button>
      </div>

      {/* Autoplay prompt - shows when autoplay fails */}
      {showPrompt && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 bg-granthRed/90 text-white px-4 py-2 rounded-lg shadow-lg backdrop-blur-sm">
          <p className="text-sm">🎵 Click anywhere to start the music!</p>
        </div>
      )}

      {/* Loading indicator */}
      {!isLoaded && (
        <div className="fixed bottom-20 right-4 z-50 bg-black/50 text-white px-3 py-1 rounded text-sm">
          Loading music...
        </div>
      )}
    </>
  );
};

export default BackgroundMusic;