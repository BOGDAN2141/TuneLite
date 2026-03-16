import React, { useState, useEffect } from "react";

const Favorite = ({ 
  favorites,
  setFavorites,
  toggleFavorite,
  isFavorite,
  currentTrack,
  setCurrentTrack,
  isPlaying,
  setIsPlaying,
  playlists,
  createPlaylist,
  deletePlaylist,
  addTrackToPlaylist,
  removeTrackFromPlaylist,
  setCurrentPlaylist
}) => {
  const [activeTab, setActiveTab] = useState('favorites');
  const [activePlaylist, setActivePlaylist] = useState(null);
  const [newPlaylistName, setNewPlaylistName] = useState("");
  const [showCreateForm, setShowCreateForm] = useState(false);

  const handlePlay = (track) => {
    if (currentTrack?.id === track.id) {
      setIsPlaying(!isPlaying);
    } else {
      setCurrentTrack(track);
      setIsPlaying(true);
    }
  };

  const handleCreatePlaylist = (e) => {
    e.preventDefault();
    if (newPlaylistName.trim()) {
      createPlaylist(newPlaylistName.trim());
      setNewPlaylistName("");
      setShowCreateForm(false);
    }
  };

  const getActiveTracks = () => {
    if (activeTab === 'favorites') return favorites;
    if (activeTab === 'playlist' && activePlaylist) {
      const playlist = playlists.find(p => p.id === activePlaylist);
      return playlist ? playlist.tracks : [];
    }
    return [];
  };

  const getCurrentPlaylistObject = () => {
    if (activeTab === 'favorites') return { tracks: favorites, name: 'Избранное' };
    if (activeTab === 'playlist' && activePlaylist) {
      return playlists.find(p => p.id === activePlaylist);
    }
    return null;
  };

  const activeTracks = getActiveTracks();

  useEffect(() => {
    const playlist = getCurrentPlaylistObject();
    if (setCurrentPlaylist && playlist) {
      setCurrentPlaylist(playlist);
    }
  }, [activeTab, activePlaylist, favorites, playlists]);

  return (
    <div className="container2 favorite-page">
      <div className="favorite-header">
        <h1>
          <svg className="header-icon" viewBox="0 0 512 512" fill="currentColor">
            <path d="M47.6 300.4L228.3 469.1c7.5 7 17.4 10.9 27.7 10.9s20.2-3.9 27.7-10.9L464.4 300.4c30.4-28.3 47.6-68 47.6-109.5v-5.8c0-69.9-50.5-129.5-119.4-141C347 36.5 300.6 51.4 268 84L256 96 244 84c-32.6-32.6-79-47.5-124.6-39.9C50.5 55.6 0 115.2 0 185.1v5.8c0 41.5 17.2 81.2 47.6 109.5z"/>
          </svg>
          Ваше избранное
        </h1>
      </div>

      <div className="favorite-tabs">
        <button className={`tab-btn ${activeTab === 'favorites' ? 'active' : ''}`}
          onClick={() => { setActiveTab('favorites'); setActivePlaylist(null); }}>
          <svg className="tab-icon" viewBox="0 0 512 512" fill="currentColor">
            <path d="M47.6 300.4L228.3 469.1c7.5 7 17.4 10.9 27.7 10.9s20.2-3.9 27.7-10.9L464.4 300.4c30.4-28.3 47.6-68 47.6-109.5v-5.8c0-69.9-50.5-129.5-119.4-141C347 36.5 300.6 51.4 268 84L256 96 244 84c-32.6-32.6-79-47.5-124.6-39.9C50.5 55.6 0 115.2 0 185.1v5.8c0 41.5 17.2 81.2 47.6 109.5z"/>
          </svg>
          Избранное ({favorites.length})
        </button>
        <button className={`tab-btn ${activeTab === 'playlist' ? 'active' : ''}`}
          onClick={() => setActiveTab('playlist')}>
          <svg className="tab-icon" viewBox="0 0 512 512" fill="currentColor">
            <path d="M64 480h384c35.3 0 64-28.7 64-64V160c0-35.3-28.7-64-64-64H288l-64-64H64c-35.3 0-64 28.7-64 64v320c0 35.3 28.7 64 64 64z"/>
          </svg>
          Плейлисты ({playlists.length})
        </button>
      </div>

      {activeTab === 'playlist' && (
        <>
          <div className="playlist-create-section">
            {!showCreateForm ? (
              <button className="create-playlist-btn" onClick={() => setShowCreateForm(true)}>
                <svg className="btn-icon" viewBox="0 0 512 512" fill="currentColor">
                  <path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM232 344l0-64l-64 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l64 0l0-64c0-13.3 10.7-24 24-24s24 10.7 24 24l0 64l64 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-64 0l0 64c0 13.3-10.7 24-24 24s-24-10.7-24-24z"/>
                </svg>
                Создать плейлист
              </button>
            ) : (
              <form onSubmit={handleCreatePlaylist} className="create-playlist-form">
                <input type="text" placeholder="Название плейлиста..." value={newPlaylistName}
                  onChange={(e) => setNewPlaylistName(e.target.value)} className="playlist-name-input" autoFocus />
                <button type="submit" className="create-playlist-submit">Создать</button>
                <button type="button" className="create-playlist-cancel" onClick={() => setShowCreateForm(false)}>Отмена</button>
              </form>
            )}
          </div>

          {playlists.length === 0 ? (
            <div className="empty-state">
              <svg className="empty-icon" viewBox="0 0 512 512" fill="currentColor">
                <path d="M64 480h384c35.3 0 64-28.7 64-64V160c0-35.3-28.7-64-64-64H288l-64-64H64c-35.3 0-64 28.7-64 64v320c0 35.3 28.7 64 64 64z"/>
              </svg>
              <p>У вас пока нет плейлистов</p>
            </div>
          ) : !activePlaylist ? (
            <div className="playlists-grid">
              {playlists.map(playlist => (
                <div key={playlist.id} className="playlist-card">
                  <div className="playlist-card-header">
                    <svg className="playlist-card-icon-svg" viewBox="0 0 512 512" fill="currentColor">
                      <path d="M64 480h384c35.3 0 64-28.7 64-64V160c0-35.3-28.7-64-64-64H288l-64-64H64c-35.3 0-64 28.7-64 64v320c0 35.3 28.7 64 64 64z"/>
                    </svg>
                    <h3 className="playlist-card-name">{playlist.name}</h3>
                  </div>
                  <p className="playlist-card-count">{playlist.tracks.length} треков</p>
                  <div className="playlist-card-actions">
                    <button className="playlist-card-btn open" onClick={() => setActivePlaylist(playlist.id)}>Открыть</button>
                    <button className="playlist-card-btn delete" onClick={() => deletePlaylist(playlist.id)}>Удалить</button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="playlist-detail">
              <button className="back-to-playlists" onClick={() => setActivePlaylist(null)}>← Назад</button>
              {playlists.find(p => p.id === activePlaylist) && (
                <h2 className="playlist-detail-title">
                  <svg className="title-icon" viewBox="0 0 512 512" fill="currentColor">
                    <path d="M64 480h384c35.3 0 64-28.7 64-64V160c0-35.3-28.7-64-64-64H288l-64-64H64c-35.3 0-64 28.7-64 64v320c0 35.3 28.7 64 64 64z"/>
                  </svg>
                  {playlists.find(p => p.id === activePlaylist).name}
                </h2>
              )}
              <div className="tracks-list">
                {activeTracks.length === 0 ? (
                  <div className="empty-state"><p>🎵 В этом плейлисте пока нет треков</p></div>
                ) : activeTracks.map((track, index) => (
                  <div key={track.id} className={`track-list-item ${currentTrack?.id === track.id ? 'active' : ''}`}>
                    <span className="track-number">{index + 1}</span>
                    <img src={track.album.cover_small} alt={track.title} className="track-list-cover" />
                    <div className="track-list-info">
                      <h4 className="track-list-title">{track.title}</h4>
                      <p className="track-list-artist">{track.artist.name}</p>
                    </div>
                    <button className="track-list-play" onClick={() => handlePlay(track)}>
                      {currentTrack?.id === track.id && isPlaying ? '⏸' : '▶'}
                    </button>
                    <button className="track-list-remove" onClick={() => removeTrackFromPlaylist(activePlaylist, track.id)}>✕</button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {activeTab === 'favorites' && (
        <div className="tracks-list">
          {favorites.length === 0 ? (
            <div className="empty-state">
              <svg className="empty-icon" viewBox="0 0 512 512" fill="currentColor">
                <path d="M47.6 300.4L228.3 469.1c7.5 7 17.4 10.9 27.7 10.9s20.2-3.9 27.7-10.9L464.4 300.4c30.4-28.3 47.6-68 47.6-109.5v-5.8c0-69.9-50.5-129.5-119.4-141C347 36.5 300.6 51.4 268 84L256 96 244 84c-32.6-32.6-79-47.5-124.6-39.9C50.5 55.6 0 115.2 0 185.1v5.8c0 41.5 17.2 81.2 47.6 109.5z"/>
              </svg>
              <p>У вас пока нет избранных треков</p>
            </div>
          ) : favorites.map((track, index) => (
            <div key={track.id} className={`track-list-item ${currentTrack?.id === track.id ? 'active' : ''}`}>
              <span className="track-number">{index + 1}</span>
              <img src={track.album.cover_small} alt={track.title} className="track-list-cover" />
              <div className="track-list-info">
                <h4 className="track-list-title">{track.title}</h4>
                <p className="track-list-artist">{track.artist.name}</p>
              </div>
              <button className="track-list-play" onClick={() => handlePlay(track)}>
                {currentTrack?.id === track.id && isPlaying ? '⏸' : '▶'}
              </button>
              <button className={`track-action-btn favorite ${isFavorite(track.id) ? 'active' : ''}`}
                onClick={(e) => { e.stopPropagation(); toggleFavorite(track); }}>
                <svg viewBox="0 0 512 512" fill="currentColor">
                  <path d="M47.6 300.4L228.3 469.1c7.5 7 17.4 10.9 27.7 10.9s20.2-3.9 27.7-10.9L464.4 300.4c30.4-28.3 47.6-68 47.6-109.5v-5.8c0-69.9-50.5-129.5-119.4-141C347 36.5 300.6 51.4 268 84L256 96 244 84c-32.6-32.6-79-47.5-124.6-39.9C50.5 55.6 0 115.2 0 185.1v5.8c0 41.5 17.2 81.2 47.6 109.5z"/>
                </svg>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorite;