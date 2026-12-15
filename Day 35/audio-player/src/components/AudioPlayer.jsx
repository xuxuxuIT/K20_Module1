import { useEffect, useRef, useState } from "react";
import vivaLaVida from "../songs/Viva La Vida (1).mp3";
import hoaVang from "../songs/Tôi Thấy Hoa Vàng Trên Cỏ Xanh (XHTDRLX2).mp3";
import thatGirl from "../songs/That Girl.mp3";
import sayYesToHeaven from "../songs/Say Yes To Heaven.mp3";

const SONGS = [
  {
    title: "Viva La Vida",
    url: vivaLaVida,
  },
  {
    title: "Tôi Thấy Hoa Vàng Trên Cỏ Xanh",
    url: hoaVang,
  },
  {
    title: "That Girl",
    url: thatGirl,
  },
  {
    title: "Say Yes To Heaven",
    url: sayYesToHeaven,
  },
];

function AudioPlayer() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [hasError, setHasError] = useState(false);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const currentSong = SONGS[currentSongIndex];

  useEffect(() => {
    audioRef.current.volume = 0.5;
  }, []);

  const handleSelectSong = (index) => {
    setHasError(false);
    setIsPlaying(false);
    setCurrentSongIndex(index);
  };

  const handlePlay = () => {
    audioRef.current.play();
  };

  const handlePause = () => {
    audioRef.current.pause();
  };

  const handleToggleMute = () => {
    audioRef.current.muted = !audioRef.current.muted;
  };

  const changeVolume = (step) => {
    const audio = audioRef.current;

    const newVolume = Math.round((audio.volume + step) * 10) / 10;
    audio.volume = Math.min(1, Math.max(0, newVolume)); // giữ trong khoảng 0 đến 1
  };

  // Trạng thái hiển thị
  let status = "Chưa phát";
  if (hasError) status = "Không tải được bài hát";
  else if (isPlaying) status = "Đang phát";

  const btn =
    "px-4 py-2 rounded-lg text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed";

  return (
    <div className="w-full max-w-md bg-white rounded-xl shadow p-6">
      <audio
        ref={audioRef}
        src={currentSong.url}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        onVolumeChange={(e) => {
          setVolume(e.target.volume);
          setIsMuted(e.target.muted);
        }}
        onError={() => setHasError(true)}
      />
      <h2 className="text-xl font-bold mb-1">{currentSong.title}</h2>
      <p className={`mb-4 ${hasError ? "text-red-600" : "text-gray-600"}`}>
        Trạng thái: {status}
        {isMuted && " (đã tắt tiếng)"}
      </p>
      {/* thanh hien thi am luong */}
      <div className="mb-4">
        <div className="flex justify-between text-sm text-gray-600 mb-1">
          <span>Âm lượng</span>
          <span>{Math.round(volume * 100)}%</span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-600 transition-all"
            style={{ width: `${isMuted ? 0 : volume * 100}%` }}
          />
        </div>
      </div>
      <select
        value={currentSongIndex}
        onChange={(event) => handleSelectSong(Number(event.target.value))}
        className="w-full mb-4 px-3 py-2 border border-gray-300 rounded-lg"
        aria-label="Chọn bài hát"
      >
        {SONGS.map((song, index) => (
          <option key={song.url} value={index}>
            {song.title}
          </option>
        ))}
      </select>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={handlePlay}
          disabled={isPlaying || hasError}
          className={btn}
        >
          Play
        </button>
        <button onClick={handlePause} disabled={!isPlaying} className={btn}>
          Pause
        </button>
        <button onClick={handleToggleMute} className={btn}>
          {isMuted ? "Unmute" : "Mute"}
        </button>
        <button
          onClick={() => changeVolume(-0.1)}
          disabled={volume <= 0}
          className={btn}
        >
          Vol -
        </button>
        <button
          onClick={() => changeVolume(0.1)}
          disabled={volume >= 1}
          className={btn}
        >
          Vol +
        </button>
      </div>
    </div>
  );
}

export default AudioPlayer;
