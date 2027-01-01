"use client";

import { useState } from "react";
import { MediaPlayerCard } from "@/components/common/MediaPlayerCard";
import { Reveal } from "@/components/common/Reveal";
import { PODCAST_EPISODE, VIDEO_CLIPS } from "@/lib/media";

/**
 * Coordinates inline video playback across the podcast and short clips so that
 * starting any video automatically stops the previously active player.
 */
export function MediaShowcaseGrid() {
  const [activeMediaId, setActiveMediaId] = useState<string | null>(null);

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-12 lg:items-stretch">
      <Reveal className="flex h-full sm:col-span-2 lg:col-span-6">
        <MediaPlayerCard
          item={PODCAST_EPISODE}
          isPlaying={activeMediaId === PODCAST_EPISODE.id}
          onPlay={() => setActiveMediaId(PODCAST_EPISODE.id)}
          onStop={() =>
            setActiveMediaId((current) =>
              current === PODCAST_EPISODE.id ? null : current
            )
          }
        />
      </Reveal>

      {VIDEO_CLIPS.map((clip, idx) => (
        <Reveal
          key={clip.id}
          delay={(idx + 1) * 0.08}
          className="flex h-full lg:col-span-3"
        >
          <MediaPlayerCard
            item={clip}
            isPlaying={activeMediaId === clip.id}
            onPlay={() => setActiveMediaId(clip.id)}
            onStop={() =>
              setActiveMediaId((current) =>
                current === clip.id ? null : current
              )
            }
          />
        </Reveal>
      ))}
    </div>
  );
}
