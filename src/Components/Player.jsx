import React, { useRef, useEffect, useState } from "react";

const Player = ({ 
  currentTrack, 
  isPlaying, 
  setIsPlaying, 
  currentPlaylist,
  setCurrentTrack, 
  isFavorite, 
  toggleFavorite 
}) => {
  const audioRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);
  const [prevVolume, setPrevVolume] = useState(0.7);
  const [error, setError] = useState(null);

  const hasValidPreview = (track) => {
    return track?.preview && track.preview.trim() !== '' && track.preview !== null;
  };

  const getCurrentQueue = () => {
    if (currentPlaylist && currentPlaylist.tracks) return currentPlaylist.tracks;
    return [];
  };

  useEffect(() => {
    setError(null);
    if (currentTrack && audioRef.current) {
      if (!hasValidPreview(currentTrack)) {
        setError("Нет доступного превью 🔇");
        setIsPlaying(false);
        setTimeout(() => handleNext(), 2000);
        return;
      }
      audioRef.current.volume = volume;
      if (isPlaying) {
        audioRef.current.play().catch(e => {
          console.log("Autoplay error:", e);
          setError("Не удалось воспроизвести");
          setIsPlaying(false);
        });
      }
    }
  }, [currentTrack]);

  useEffect(() => {
    if (audioRef.current && hasValidPreview(currentTrack)) {
      isPlaying ? audioRef.current.play().catch(() => {}) : audioRef.current.pause();
    }
  }, [isPlaying, currentTrack]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const dur = audioRef.current.duration;
      setCurrentTime(current);
      setDuration(dur);
      setProgress((current / dur) * 100);
    }
  };

  const formatTime = (time) => {
    if (!time || isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const togglePlay = () => {
    if (!hasValidPreview(currentTrack)) {
      setError("Нет доступного превью 🔇");
      return;
    }
    setIsPlaying(!isPlaying);
    setError(null);
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    setPrevVolume(newVolume);
    if (audioRef.current) audioRef.current.volume = newVolume;
    setIsMuted(newVolume === 0);
  };

  const toggleMute = () => {
    if (isMuted) {
      setVolume(prevVolume);
      if (audioRef.current) audioRef.current.volume = prevVolume;
      setIsMuted(false);
    } else {
      setPrevVolume(volume);
      setVolume(0);
      if (audioRef.current) audioRef.current.volume = 0;
      setIsMuted(true);
    }
  };

  const handleProgressClick = (e) => {
    if (!audioRef.current || !duration || !hasValidPreview(currentTrack)) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    audioRef.current.currentTime = percent * duration;
    setProgress(percent * 100);
  };


  const handleNext = () => {
    const queue = getCurrentQueue();
    if (!queue.length || !currentTrack) return;
    
    const currentIndex = queue.findIndex(t => t.id === currentTrack.id);
    let nextIndex = (currentIndex + 1) % queue.length;
    let attempts = 0;
    
    while (attempts < 10 && attempts < queue.length) {
      const nextTrack = queue[nextIndex];
      if (hasValidPreview(nextTrack)) {
        setCurrentTrack(nextTrack);
        setIsPlaying(true);
        setError(null);
        return;
      }
      nextIndex = (nextIndex + 1) % queue.length;
      attempts++;
    }
    setError("Нет доступных треков 🔇");
    setIsPlaying(false);
  };

  const handlePrev = () => {
    const queue = getCurrentQueue();
    if (!queue.length || !currentTrack) return;
    
    const currentIndex = queue.findIndex(t => t.id === currentTrack.id);
    let prevIndex = currentIndex <= 0 ? queue.length - 1 : currentIndex - 1;
    let attempts = 0;
    
    while (attempts < 10 && attempts < queue.length) {
      const prevTrack = queue[prevIndex];
      if (hasValidPreview(prevTrack)) {
        setCurrentTrack(prevTrack);
        setIsPlaying(true);
        setError(null);
        return;
      }
      prevIndex = prevIndex <= 0 ? queue.length - 1 : prevIndex - 1;
      attempts++;
    }
    setError("Нет доступных треков 🔇");
    setIsPlaying(false);
  };

  const handleEnded = () => handleNext();
  const handleAudioError = () => {
    setError("Ошибка загрузки аудио");
    setIsPlaying(false);
    handleNext();
  };

  if (!currentTrack) return null;

  return (
    <div className="player-bar">
      <audio ref={audioRef} src={hasValidPreview(currentTrack) ? currentTrack.preview : undefined}
        onTimeUpdate={handleTimeUpdate} onEnded={handleEnded} onError={handleAudioError}
        onLoadedMetadata={() => setDuration(audioRef.current?.duration)} />

      <div className="player-info">
        <div className="player-cover-wrapper">
          <img src={currentTrack.album.cover_medium} alt={currentTrack.title} className="player-cover" />
          {!hasValidPreview(currentTrack) && <div className="no-preview-badge">🔇</div>}
          <div className={`playing-indicator ${isPlaying && hasValidPreview(currentTrack) ? 'active' : ''}`}>
            <span></span><span></span><span></span>
          </div>
        </div>
        <div className="player-text">
          <h4 className="player-title">{currentTrack.title}</h4>
          <p className="player-artist">{currentTrack.artist.name}</p>
        </div>
        <button className={`player-favorite-btn ${isFavorite?.(currentTrack.id) ? 'active' : ''}`}
          onClick={() => toggleFavorite?.(currentTrack)} title="Избранное">
          <svg viewBox="0 0 512 512" fill="currentColor">
            <path d="M47.6 300.4L228.3 469.1c7.5 7 17.4 10.9 27.7 10.9s20.2-3.9 27.7-10.9L464.4 300.4c30.4-28.3 47.6-68 47.6-109.5v-5.8c0-69.9-50.5-129.5-119.4-141C347 36.5 300.6 51.4 268 84L256 96 244 84c-32.6-32.6-79-47.5-124.6-39.9C50.5 55.6 0 115.2 0 185.1v5.8c0 41.5 17.2 81.2 47.6 109.5z"/>
          </svg>
        </button>
      </div>

      <div className="player-controls">
        <div className="control-buttons">
          <button onClick={handlePrev} className="control-btn secondary" title="Previous" disabled={!hasValidPreview(currentTrack)}>
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/></svg>
          </button>
          <button onClick={togglePlay} className={`control-btn primary ${!hasValidPreview(currentTrack) ? 'disabled' : ''}`} title={isPlaying ? "Pause" : "Play"}>
            {!hasValidPreview(currentTrack) ? <span>🔇</span> : isPlaying ? 
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg> :
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>}
          </button>
          <button onClick={handleNext} className="control-btn secondary" title="Next" disabled={!hasValidPreview(currentTrack)}>
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/></svg>
          </button>
        </div>
        <div className="progress-wrapper">
          <span className="time">{formatTime(currentTime)}</span>
          <div className={`progress-bar-container ${!hasValidPreview(currentTrack) ? 'disabled' : ''}`} onClick={handleProgressClick}>
            <div className="progress-track"><div className="progress-fill" style={{ width: `${hasValidPreview(currentTrack) ? progress : 0}%` }}></div></div>
          </div>
          <span className="time">{hasValidPreview(currentTrack) ? formatTime(duration) : '0:30'}</span>
        </div>
      </div>

      <div className="player-volume">
        <button onClick={toggleMute} className="volume-btn" title={isMuted ? "Unmute" : "Mute"} disabled={!hasValidPreview(currentTrack)}>
          {isMuted || volume === 0 ? (
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>
          ) : volume < 0.5 ? (
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM5 9v6h4l5 5V4L9 9H5z"/></svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>
          )}
        </button>
        <input type="range" min="0" max="1" step="0.01" value={volume} onChange={handleVolumeChange} className="volume-slider" disabled={!hasValidPreview(currentTrack)} />
      </div>

      {error && <div className="player-error-toast">⚠️ {error}<button onClick={() => setError(null)} className="toast-close">×</button></div>}
    </div>
  );
};

export default Player;