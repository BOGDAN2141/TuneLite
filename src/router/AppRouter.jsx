import React from "react";
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";
import Home from "../Components/Home";
import Music from "../Components/Music";
import Tarif from "../Components/Tarif";
import Favorite from "../Components/Favorite";
import Auth from "../Components/Auth";

// ✅ Компонент защиты маршрутов
const ProtectedRoute = ({ user, children }) => {
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

const AppRouter = ({ 
  user,
  setUser,
  onLogout,
  currentTrack, 
  setCurrentTrack, 
  isPlaying, 
  setIsPlaying,
  searchResults,
  setSearchResults,
  searchQuery,
  setSearchQuery,
  favorites,
  setFavorites,
  toggleFavorite,
  isFavorite,
  playlists,
  setPlaylists,
  createPlaylist,
  deletePlaylist,
  addTrackToPlaylist,
  removeTrackFromPlaylist,
  currentPlaylist,
  setCurrentPlaylist
}) => {
  return (
    <Router>
      <div className="navbar">
        <Link to="/" className="brand">TuneLite</Link>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/music">Music</Link>
          <Link to="/favorite">Favorite</Link>
          <Link to="/tarif">Tariff</Link>
        </nav>
        
        {/* Меню пользователя */}
        {user ? (
          <div className="user-menu">
            <span className="user-email">{user.email}</span>
            <button onClick={onLogout} className="logout-btn">SING OUT</button>
          </div>
        ) : (
          <Link to="/login" className="button">SIGN IN</Link>
        )}
      </div>
      
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          
          {/* ✅ Защищённый маршрут Music */}
          <Route 
            path="/music" 
            element={
              <ProtectedRoute user={user}>
                <Music 
                  currentTrack={currentTrack} 
                  setCurrentTrack={setCurrentTrack}
                  isPlaying={isPlaying}
                  setIsPlaying={setIsPlaying}
                  searchResults={searchResults}
                  setSearchResults={setSearchResults}
                  searchQuery={searchQuery}
                  setSearchQuery={setSearchQuery}
                  favorites={favorites}
                  toggleFavorite={toggleFavorite}
                  isFavorite={isFavorite}
                  playlists={playlists}
                  addTrackToPlaylist={addTrackToPlaylist}
                  setCurrentPlaylist={setCurrentPlaylist}
                /> 
              </ProtectedRoute>
            } 
          />
          
          {/* ✅ Защищённый маршрут Favorite */}
          <Route 
            path="/favorite" 
            element={
              <ProtectedRoute user={user}>
                <Favorite 
                  favorites={favorites}
                  setFavorites={setFavorites}
                  toggleFavorite={toggleFavorite}
                  isFavorite={isFavorite}
                  currentTrack={currentTrack}
                  setCurrentTrack={setCurrentTrack}
                  isPlaying={isPlaying}
                  setIsPlaying={setIsPlaying}
                  playlists={playlists}
                  createPlaylist={createPlaylist}
                  deletePlaylist={deletePlaylist}
                  addTrackToPlaylist={addTrackToPlaylist}
                  removeTrackFromPlaylist={removeTrackFromPlaylist}
                  setCurrentPlaylist={setCurrentPlaylist}
                /> 
              </ProtectedRoute>
            } 
          />
          
          <Route path="/tarif" element={<Tarif />} />
          
          {/* Маршрут авторизации */}
          <Route 
            path="/login" 
            element={user ? <Navigate to="/music" replace /> : <Auth setUser={setUser} />} 
          />
        </Routes>
      </div>
    </Router>
  );
} 

export default AppRouter;