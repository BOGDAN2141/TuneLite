import React, { useState, useEffect } from "react";
import AppRouter from "./router/AppRouter";
import Player from "./Components/Player";
import { auth } from "./firebaseConfig";
import { onAuthStateChanged } from "firebase/auth";

const App = () => {
  // Состояние плеера
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  
  // Состояние музыки
  const [searchResults, setSearchResults] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  
  // Состояние избранного и плейлистов
  const [favorites, setFavorites] = useState([]);
  const [playlists, setPlaylists] = useState([]);
  
  // ✅ Текущая очередь треков (для умного Next/Prev)
  const [currentPlaylist, setCurrentPlaylist] = useState(null);
  
  // Состояние авторизации
  const [user, setUser] = useState(null);
  const [loadingAuth, setLoadingAuth] = useState(true);

  // Проверка авторизации при загрузке
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setLoadingAuth(false);
    });
    return () => unsubscribe();
  }, []);

  // Загрузка данных из localStorage
  useEffect(() => {
    const savedFavorites = localStorage.getItem('tuneLite_favorites');
    const savedPlaylists = localStorage.getItem('tuneLite_playlists');
    if (savedFavorites) setFavorites(JSON.parse(savedFavorites));
    if (savedPlaylists) setPlaylists(JSON.parse(savedPlaylists));
  }, []);

  // Сохранение в localStorage
  useEffect(() => {
    localStorage.setItem('tuneLite_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('tuneLite_playlists', JSON.stringify(playlists));
  }, [playlists]);

  // Функции для избранного
  const toggleFavorite = (track) => {
    const exists = favorites.find(t => t.id === track.id);
    if (exists) {
      setFavorites(favorites.filter(t => t.id !== track.id));
    } else {
      setFavorites([...favorites, track]);
    }
  };

  const isFavorite = (trackId) => favorites.some(t => t.id === trackId);

  // Функции для плейлистов
  const createPlaylist = (name) => {
    const newPlaylist = { 
      id: Date.now(), 
      name, 
      tracks: [], 
      createdAt: new Date().toISOString() 
    };
    setPlaylists([...playlists, newPlaylist]);
  };

  const deletePlaylist = (playlistId) => {
    setPlaylists(playlists.filter(p => p.id !== playlistId));
  };

  const addTrackToPlaylist = (playlistId, track) => {
    setPlaylists(playlists.map(playlist => {
      if (playlist.id === playlistId) {
        const exists = playlist.tracks.find(t => t.id === track.id);
        if (!exists) {
          return { ...playlist, tracks: [...playlist.tracks, track] };
        }
      }
      return playlist;
    }));
  };

  const removeTrackFromPlaylist = (playlistId, trackId) => {
    setPlaylists(playlists.map(playlist => {
      if (playlist.id === playlistId) {
        return { ...playlist, tracks: playlist.tracks.filter(t => t.id !== trackId) };
      }
      return playlist;
    }));
  };

  const handleLogout = async () => {
    await auth.signOut();
    setUser(null);
  };

  // Экран загрузки
  if (loadingAuth) {
    return (
      <div className="loading-screen">
        <div className="spinner"></div>
        <p>Загрузка TuneLite...</p>
      </div>
    );
  }

  return (
    <div className="app-container">
      <AppRouter 
        // Авторизация
        user={user}
        setUser={setUser}
        onLogout={handleLogout}
        
        // Плеер
        currentTrack={currentTrack} 
        setCurrentTrack={setCurrentTrack}
        isPlaying={isPlaying}
        setIsPlaying={setIsPlaying}
        
        // Музыка
        searchResults={searchResults}
        setSearchResults={setSearchResults}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        
        // Избранное и плейлисты
        favorites={favorites}
        setFavorites={setFavorites}
        toggleFavorite={toggleFavorite}
        isFavorite={isFavorite}
        playlists={playlists}
        setPlaylists={setPlaylists}
        createPlaylist={createPlaylist}
        deletePlaylist={deletePlaylist}
        addTrackToPlaylist={addTrackToPlaylist}
        removeTrackFromPlaylist={removeTrackFromPlaylist}
        
        // ✅ Очередь треков
        currentPlaylist={currentPlaylist}
        setCurrentPlaylist={setCurrentPlaylist}
      />
      
      {/* Плеер всегда виден, если есть трек */}
      {currentTrack && (
        <Player 
          currentTrack={currentTrack} 
          isPlaying={isPlaying} 
          setIsPlaying={setIsPlaying}
          // ✅ Передаём текущую очередь для умного Next/Prev
          currentPlaylist={currentPlaylist}
          setCurrentTrack={setCurrentTrack}
          isFavorite={isFavorite}
          toggleFavorite={toggleFavorite}
        />
      )}
    </div>
  );
};

export default App;