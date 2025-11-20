import React, { createContext, useEffect, useState } from "react";
import Cookies from "js-cookie";

const STORAGE_KEY = "nxtwatch_saved_videos_v1";

const NxtWatchContext = createContext({
  isDarkTheme: false,
  toggleTheme: () => {},
  isAuthenticated: false,
  login: () => {},
  logout: () => {},
  savedVideos: [],
  addVideoToSaved: () => {},
  removeVideoFromSaved: () => {},
});

export const NxtWatchProvider = ({ children }) => {
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(
    !!Cookies.get("jwt_token")
  );

  const [savedVideos, setSavedVideos] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
      return [];
    } catch (e) {
      console.warn("Failed reading saved videos from localStorage:", e);
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedVideos));
    } catch (e) {
      console.warn("Failed writing saved videos to localStorage:", e);
    }
  }, [savedVideos]);

  const toggleTheme = () => setIsDarkTheme((p) => !p);

  const login = () => setIsAuthenticated(true);

  const logout = () => {
    Cookies.remove("jwt_token");
    setIsAuthenticated(false);
  };

  const addVideoToSaved = (video) => {
    setSavedVideos((prev) => {
      if (!video || !video.id) return prev;
      const exists = prev.some((v) => v.id === video.id);
      if (exists) return prev;
      return [...prev, video];
    });
  };

  const removeVideoFromSaved = (videoId) => {
    setSavedVideos((prev) => prev.filter((v) => v.id !== videoId));
  };

  const value = {
    isDarkTheme,
    toggleTheme,
    isAuthenticated,
    login,
    logout,
    savedVideos,
    addVideoToSaved,
    removeVideoFromSaved,
  };

  return (
    <NxtWatchContext.Provider value={value}>
      {children}
    </NxtWatchContext.Provider>
  );
};

export default NxtWatchContext;
