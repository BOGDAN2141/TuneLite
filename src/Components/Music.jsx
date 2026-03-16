import React, { useState, useEffect } from "react";
import TrackCard from "./TrackCard";

const Music = ({ 
  currentTrack, 
  setCurrentTrack, 
  isPlaying, 
  setIsPlaying,
  searchResults,
  setSearchResults,
  searchQuery,
  setSearchQuery,
  favorites,
  toggleFavorite,
  isFavorite,
  playlists,
  addTrackToPlaylist,
  setCurrentPlaylist  
}) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const [showPlaylistMenu, setShowPlaylistMenu] = useState(null);
  const [usingItunes, setUsingItunes] = useState(false);


  const hasValidPreview = (track) => {
    return track?.preview && track.preview.trim() !== '' && track.preview !== null;
  };

  const hasValidPreviewItunes = (track) => {
    return track?.previewUrl && track.previewUrl.trim() !== '';
  };

  const convertItunesTrack = (itunesTrack) => {
    const highResUrl = itunesTrack.artworkUrl100?.replace('100x100', '1000x1000');
    return {
      id: itunesTrack.trackId,
      title: itunesTrack.trackName,
      artist: { name: itunesTrack.artistName },
      album: { 
        cover_small: itunesTrack.artworkUrl30?.replace('30x30', '100x100'),
        cover_medium: highResUrl,
        cover_large: highResUrl,
        cover_xl: highResUrl
      },
      preview: itunesTrack.previewUrl,
      link: itunesTrack.trackViewUrl,
      duration: itunesTrack.trackTimeMillis / 1000,
      source: 'itunes'
    };
  };


  const convertDeezerTrack = (track) => ({
    ...track,
    album: {
      ...track.album,
      cover_medium: track.album.cover_big || track.album.cover_xl || track.album.cover_medium,
      cover_large: track.album.cover_xl || track.album.cover_big || track.album.cover_medium,
      cover_xl: track.album.cover_xl || track.album.cover_big
    }
  });

  const updateCurrentQueue = (tracks, name = 'Поиск') => {
    if (setCurrentPlaylist && tracks.length > 0) {
      setCurrentPlaylist({ tracks, name });
    }
  };

  useEffect(() => {
    if (isInitialLoad && searchResults.length === 0) {
      loadPopularTracks();
      setIsInitialLoad(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchQuery.trim().length >= 2) {
        searchMusic(searchQuery);
      } else if (searchQuery.trim().length === 0 && searchResults.length > 0 && !isInitialLoad) {
        loadPopularTracks();
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    if (searchResults.length > 0 && setCurrentPlaylist) {
      const queueName = searchQuery.trim().length >= 2 
        ? `Поиск: "${searchQuery}"` 
        : 'Популярные треки';
      updateCurrentQueue(searchResults, queueName);
    }
  }, [searchResults, searchQuery]);

  const loadPopularTracks = async () => {
    setLoading(true);
    setError(null);
    setUsingItunes(false);
    
    try {
      const proxies = [
        `https://corsproxy.io/?${encodeURIComponent('https://api.deezer.com/chart/0/tracks?limit=50')}`,
        `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent('https://api.deezer.com/chart/0/tracks?limit=50')}`
      ];

      for (let proxy of proxies) {
        try {
          const response = await fetch(proxy, { method: 'GET', headers: { 'Accept': 'application/json' }});
          if (!response.ok) continue;
          const result = await response.json();
          if (typeof result === 'string' && result.startsWith('<')) continue;
          
          const data = result.contents ? JSON.parse(result.contents) : (result.data || result);
          if (data?.data?.length > 0) {
            const tracksWithPreview = data.data
              .filter(hasValidPreview)
              .map(convertDeezerTrack)
              .slice(0, 25);
            
            if (tracksWithPreview.length > 0) {
              setSearchResults(tracksWithPreview);
              setLoading(false);
              return;
            }
          }
        } catch (e) {
          console.warn('Deezer proxy failed:', e);
          continue;
        }
      }
    } catch (e) {
      console.warn('Deezer fetch failed:', e);
    }
    
    // Fallback: iTunes
    try {
      setUsingItunes(true);
      const popularArtists = ['The Weeknd', 'Taylor Swift', 'Drake', 'Ed Sheeran', 'Billie Eilish'];
      const randomArtist = popularArtists[Math.floor(Math.random() * popularArtists.length)];
      
      const searchResp = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(randomArtist)}&media=music&limit=25`);
      const searchData = await searchResp.json();
      
      if (searchData?.results?.length > 0) {
        const converted = searchData.results
          .filter(hasValidPreviewItunes)
          .map(convertItunesTrack)
          .slice(0, 25);
        
        if (converted.length > 0) {
          setSearchResults(converted);
          setError(null);
          setLoading(false);
          return;
        }
      }
    } catch (e) {
      console.warn('iTunes fallback failed:', e);
    }
    
    setError("Не удалось загрузить треки. Проверьте интернет.");
    setLoading(false);
  };

  const searchMusic = async (searchQueryText) => {
    if (!searchQueryText.trim()) return;
    
    setLoading(true);
    setError(null);
    setUsingItunes(false);
    
    try {
      const proxies = [
        `https://corsproxy.io/?${encodeURIComponent(`https://api.deezer.com/search?q=${searchQueryText}`)}`,
        `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(`https://api.deezer.com/search?q=${searchQueryText}`)}`
      ];

      for (let proxy of proxies) {
        try {
          const response = await fetch(proxy, { method: 'GET', headers: { 'Accept': 'application/json' }});
          if (!response.ok) continue;
          const result = await response.json();
          if (typeof result === 'string' && result.startsWith('<')) continue;
          
          const data = result.contents ? JSON.parse(result.contents) : (result.data || result);
          if (data?.data?.length > 0) {
            const tracksWithPreview = data.data
              .filter(hasValidPreview)
              .map(convertDeezerTrack);
            
            if (tracksWithPreview.length > 0) {
              setSearchResults(tracksWithPreview);
              setLoading(false);
              return;
            }
          }
        } catch (e) {
          console.warn('Deezer search proxy failed:', e);
          continue;
        }
      }
    } catch (e) {
      console.warn('Deezer search failed:', e);
    }

    try {
      setUsingItunes(true);
      const response = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(searchQueryText)}&media=music&limit=25`);
      const data = await response.json();
      
      if (data?.results?.length > 0) {
        const converted = data.results
          .filter(hasValidPreviewItunes)
          .map(convertItunesTrack);
        
        if (converted.length > 0) {
          setSearchResults(converted);
          setError(null);
          setLoading(false);
          return;
        }
      }
    } catch (e) {
      console.warn('iTunes search failed:', e);
    }
    
    setError("Ничего не найдено. Попробуйте другой запрос.");
    setLoading(false);
  };

  const handlePlay = (track) => {
    if (currentTrack?.id === track.id) {
      setIsPlaying(!isPlaying);
    } else {
      setCurrentTrack(track);
      setIsPlaying(true);
    }
  };

  const clearSearch = () => {
    setSearchQuery("");
    loadPopularTracks();
    setError(null);
  };

  return (
    <div className="container2 music-page">
      <div className="music-header">
        <h1>
          {searchQuery.trim().length >= 2 ? `Результаты: "${searchQuery}"` : "🔥 Популярные треки"}
        </h1>
        <form onSubmit={(e) => e.preventDefault()} className="search-form">
          <input
            type="text"
            placeholder="Search for artists, songs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="search-btn" disabled={loading}>
            {loading ? (
              // ⏳ Красивая иконка загрузки (спиннер)
              <svg className="search-loading-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" strokeOpacity="0.25"/>
                <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round"/>
              </svg>
            ) : (
              // 🔍 Красивая иконка поиска
              <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
              </svg>
            )}
          </button>
          {searchQuery.trim().length > 0 && (
            <button type="button" onClick={clearSearch} className="clear-btn">✕</button>
          )}
        </form>
      </div>
      {error && <div className="error-message">⚠️ {error}</div>}
      
      {loading && (
        <div className="loader">
          <div className="spinner"></div>
          <p>{searchResults.length > 0 ? "Обновление..." : "Загрузка треков..."}</p>
        </div>
      )}

      <div className="tracks-grid">
        {searchResults.map((track) => (
          <TrackCard
            key={track.id}
            track={track}
            currentTrack={currentTrack}
            isPlaying={isPlaying}
            onPlay={handlePlay}
            isFavorite={isFavorite(track.id)}
            onToggleFavorite={toggleFavorite}
            showPlaylistMenu={showPlaylistMenu}
            onTogglePlaylistMenu={setShowPlaylistMenu}
            playlists={playlists}
            onPlaylistSelect={addTrackToPlaylist}
          />
        ))}
      </div>
      
      {searchResults.length === 0 && !loading && !error && (
        <div className="empty-state">
          <p>🎵 Start typing to find your favorite music!</p>
          <p style={{fontSize: '14px', marginTop: '10px', color: '#666'}}>
            Try: Eminem, Daft Punk, Beatles, Rihanna
          </p>
        </div>
      )}
    </div>
  );
};

export default Music;