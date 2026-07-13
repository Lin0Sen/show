import { useEffect, useRef, useState } from "react";

/**
 * 音频播放 hook：根据当前章节 id + step 加载对应 mp3。
 * Auto 模式下音频结束自动推进 step。
 * 文件不存在（404）时静默，不阻塞。
 */
export function useAudioPlayer(
  chapterId: string,
  step: number,
  opts: { audioEnabled: boolean; onEnded: () => void }
) {
  const { audioEnabled, onEnded } = opts;
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!audioEnabled) return;
    const audio = new Audio(`/audio/${chapterId}/${step + 1}.mp3`);
    audioRef.current = audio;

    audio.addEventListener("play", () => setIsPlaying(true));
    audio.addEventListener("pause", () => setIsPlaying(false));
    audio.addEventListener("ended", () => {
      setIsPlaying(false);
      onEnded();
    });
    audio.addEventListener("error", () => {
      // 文件不存在或加载失败：直接推进
      setIsPlaying(false);
      onEnded();
    });

    audio.play().catch(() => {
      // autoplay 被阻止：忽略，等用户首次交互
    });

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, [chapterId, step, audioEnabled, onEnded]);

  return { isPlaying };
}
