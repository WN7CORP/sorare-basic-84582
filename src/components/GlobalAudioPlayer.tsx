import { useAudioPlayer } from "@/contexts/AudioPlayerContext";
import StickyAudioPlayer from "./StickyAudioPlayer";

const GlobalAudioPlayer = () => {
  const { currentAudio, isPlaying, closePlayer, audioRef } = useAudioPlayer();

  if (!currentAudio) return null;

  return (
    <>
      <audio ref={audioRef} src={currentAudio.url_audio} />
      <StickyAudioPlayer
        isOpen={!!currentAudio}
        onClose={closePlayer}
        audioUrl={currentAudio.url_audio}
        title={currentAudio.titulo}
      />
    </>
  );
};

export default GlobalAudioPlayer;
