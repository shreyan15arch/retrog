import React, { useEffect, useState } from 'react';

interface VisualizerProps {
  isPlaying: boolean;
  barCount?: number;
}

export const Visualizer: React.FC<VisualizerProps> = ({
  isPlaying,
  barCount = 18,
}) => {
  const [heights, setHeights] = useState<number[]>([]);

  useEffect(() => {
    // Generate initial baseline heights
    const initial = Array.from({ length: barCount }, () => Math.floor(Math.random() * 20) + 10);
    setHeights(initial);

    let interval: number | null = null;
    if (isPlaying) {
      interval = window.setInterval(() => {
        setHeights(
          Array.from({ length: barCount }, (_, i) => {
            // Center bars higher
            const centerMultiplier = 1 - Math.abs(i - barCount / 2) / (barCount / 2);
            const base = 15 + centerMultiplier * 40;
            return Math.floor(Math.random() * base) + 15;
          })
        );
      }, 150);
    } else {
      setHeights(Array.from({ length: barCount }, () => 8));
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying, barCount]);

  return (
    <div className="flex items-end justify-center gap-1 sm:gap-1.5 h-12 w-full max-w-md mx-auto my-1 px-4 z-10">
      {heights.map((h, i) => {
        // Alternating neon colors
        const colorClass =
          i % 3 === 0
            ? 'bg-cyan-400 box-glow-cyan'
            : i % 3 === 1
            ? 'bg-pink-500 box-glow-pink'
            : 'bg-amber-400';

        return (
          <div
            key={i}
            className={`w-1.5 sm:w-2 rounded-t transition-all duration-150 ${colorClass}`}
            style={{ height: `${h}%` }}
          />
        );
      })}
    </div>
  );
};
