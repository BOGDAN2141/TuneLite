import React from "react";

const TrackCard = ({ 
  track, 
  isPlaying, 
  currentTrack, 
  onPlay, 
  isFavorite, 
  onToggleFavorite, 
  onAddToPlaylist,
  showPlaylistMenu,
  onTogglePlaylistMenu,
  playlists,
  onPlaylistSelect
}) => {
  const isActive = currentTrack?.id === track.id;
  const hasPreview = track?.preview && track.preview.trim() !== '';

  return (
    <div className={`track-card ${isActive ? 'active' : ''}`}>
      <div className="track-image-wrapper">
        <img 
          src={track.album.cover_xl || track.album.cover_large || track.album.cover_medium} 
          alt={track.title} 
          className="track-cover"
          loading="lazy"
        />
        

        <div className="play-overlay" onClick={() => hasPreview && onPlay(track)}>
          <svg className="play-icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7z"/>
          </svg>
        </div>
        
        {!hasPreview && <div className="no-preview-indicator" title="Нет превью">🔇</div>}
      </div>

      <div className="track-info">
        <div className="track-text">
          <h3 className="track-title">{track.title}</h3>
          <p className="track-artist">{track.artist.name}</p>
        </div>
        
        <div className="track-actions">

          <button className={`track-action-btn favorite ${isFavorite ? 'active' : ''}`}
            onClick={(e) => { e.stopPropagation(); onToggleFavorite(track); }} title="Избранное">
            <svg viewBox="0 0 512 512" fill="currentColor">
              <path d="M47.6 300.4L228.3 469.1c7.5 7 17.4 10.9 27.7 10.9s20.2-3.9 27.7-10.9L464.4 300.4c30.4-28.3 47.6-68 47.6-109.5v-5.8c0-69.9-50.5-129.5-119.4-141C347 36.5 300.6 51.4 268 84L256 96 244 84c-32.6-32.6-79-47.5-124.6-39.9C50.5 55.6 0 115.2 0 185.1v5.8c0 41.5 17.2 81.2 47.6 109.5z"/>
            </svg>
          </button>
          

          <button className="track-action-btn playlist"
            onClick={(e) => { e.stopPropagation(); onTogglePlaylistMenu(track.id); }} title="В плейлист">
            <svg viewBox="0 0 512 512" fill="currentColor">
              <path d="M288 80c-17.7 0-32 14.3-32 32l0 32L64 144c-35.3 0-64 28.7-64 64l0 224c0 35.3 28.7 64 64 64l288 0c35.3 0 64-28.7 64-64l0-192c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-32c0-17.7-14.3-32-32-32l-96 0zm-96 96l192 0 0 224-192 0 0-224zm-64 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0z"/>
            </svg>
          </button>
        </div>
      </div>

      {showPlaylistMenu === track.id && (
        <div className="playlist-menu">
          <p className="playlist-menu-title">Добавить в:</p>
          {playlists.length === 0 ? (
            <p className="playlist-menu-empty">Нет плейлистов</p>
          ) : playlists.map(playlist => (
            <button key={playlist.id} className="playlist-menu-item"
              onClick={() => { onPlaylistSelect(playlist.id, track); onTogglePlaylistMenu(null); }}>
              <svg className="playlist-icon" viewBox="0 0 512 512" fill="currentColor">
                <path d="M64 96l0 320 384 0 0-224-128-128-64 0 0-64-192 0z"/>
              </svg>
              {playlist.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default TrackCard;