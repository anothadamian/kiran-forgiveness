export const WHATSAPP_MESSAGE = "Hi Varen, I’ve read your letter. 💙";

export const WHATSAPP_URL = `https://wa.me/?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

export const MUSIC_CONFIG = {
  src: "/music/blessed.mp3",
  title: "Blessed",
  artist: "Daniel Caesar",
};

export const VIDEO_CONFIG = {
  heading: "A song that reminds me of us",
  src: "/video/vid.mp4",
};

export const PHOTOPACK_POLAROIDS = [
  { src: "/photos/1.jpeg", alt: "Kiran and Varen memory 1", position: "left" as const },
  { src: "/photos/6.jpeg", alt: "Kiran and Varen memory 6", position: "right" as const },
];

export const PHOTOPACK_STRIPS = [
  [
    { src: "/photos/2.jpeg", alt: "Kiran and Varen memory 2" },
    { src: "/photos/3.jpeg", alt: "Kiran and Varen memory 3" },
  ],
  [
    { src: "/photos/4.jpeg", alt: "Kiran and Varen memory 4" },
    { src: "/photos/5.jpeg", alt: "Kiran and Varen memory 5" },
  ],
];

export function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const whole = Math.floor(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}

type LetterAudio = Pick<HTMLAudioElement, "currentTime" | "volume" | "play">;

export function startLetterMusic(audio: LetterAudio) {
  audio.currentTime = 0;
  audio.volume = 0;
  return audio.play();
}

export function revealLetterMusic(audio: Pick<HTMLAudioElement, "volume">) {
  audio.volume = 0.65;
}
