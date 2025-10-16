import React, { createContext, useContext, useState, useRef, useEffect } from "react";

interface AudioItem {
  id: number;
  titulo: string;
  url_audio: string;
  imagem_miniatura: string;
  descricao: string;
  area: string;
  tema: string;
}

interface AudioPlayerContextType {
  currentAudio: AudioItem | null;
  isPlaying: boolean;
  playAudio: (audio: AudioItem) => void;
  pauseAudio: () => void;
  togglePlayPause: () => void;
  closePlayer: () => void;
  audioRef: React.RefObject<HTMLAudioElement>;
}

const AudioPlayerContext = createContext<AudioPlayerContextType | undefined>(undefined);

export const AudioPlayerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentAudio, setCurrentAudio] = useState<AudioItem | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play();
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentAudio]);

  const playAudio = (audio: AudioItem) => {
    setCurrentAudio(audio);
    setIsPlaying(true);
  };

  const pauseAudio = () => {
    setIsPlaying(false);
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const closePlayer = () => {
    setCurrentAudio(null);
    setIsPlaying(false);
  };

  return (
    <AudioPlayerContext.Provider
      value={{
        currentAudio,
        isPlaying,
        playAudio,
        pauseAudio,
        togglePlayPause,
        closePlayer,
        audioRef,
      }}
    >
      {children}
    </AudioPlayerContext.Provider>
  );
};

export const useAudioPlayer = () => {
  const context = useContext(AudioPlayerContext);
  if (!context) {
    throw new Error("useAudioPlayer must be used within AudioPlayerProvider");
  }
  return context;
};
