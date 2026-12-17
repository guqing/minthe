"use client"

import {
  Video,
  VideoCaption,
  VideoControls,
  VideoFill,
  VideoFullscreen,
  VideoLabel,
  VideoMedia,
  VideoMute,
  VideoOverlay,
  VideoPlay,
  VideoPlayer,
  VideoPointer,
  VideoShow,
  VideoThumb,
  VideoTime,
  VideoTimeline,
  VideoTrack,
  VideoValueText,
  VideoViewport,
} from "@minthe/ui/video"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const PlayIcon = () => (
  <svg
    aria-hidden="true"
    fill="none"
    height="16"
    viewBox="0 0 16 16"
    width="16"
  >
    <path
      d="M5.1 1.52C4.33 1.05 3.33 1.61 3.33 2.52V13.48C3.33 14.39 4.33 14.95 5.1 14.48L14.15 9C14.9 8.54 14.9 7.46 14.15 7L5.1 1.52Z"
      fill="currentColor"
    />
  </svg>
)

const PlayLargeIcon = () => (
  <svg
    aria-hidden="true"
    fill="none"
    height="20"
    viewBox="0 0 20 20"
    width="20"
  >
    <path
      d="M6.38 1.9C5.41 1.31 4.17 2.01 4.17 3.15V16.85C4.17 17.99 5.41 18.69 6.38 18.1L17.69 11.25C18.63 10.68 18.63 9.32 17.69 8.75L6.38 1.9Z"
      fill="currentColor"
    />
  </svg>
)

const PauseIcon = () => (
  <svg
    aria-hidden="true"
    fill="none"
    height="16"
    viewBox="0 0 16 16"
    width="16"
  >
    <rect
      fill="currentColor"
      height="12"
      rx="1.25"
      width="3.5"
      x="3.25"
      y="2"
    />
    <rect
      fill="currentColor"
      height="12"
      rx="1.25"
      width="3.5"
      x="9.25"
      y="2"
    />
  </svg>
)

const VolumeIcon = () => (
  <svg
    aria-hidden="true"
    fill="none"
    height="16"
    viewBox="0 0 16 16"
    width="16"
  >
    <path
      d="M1.83 5.17H3.8C3.93 5.17 4.06 5.13 4.16 5.06L8.17 2.5V13.5L4.16 10.94C4.06 10.87 3.93 10.83 3.8 10.83H1.83C1.47 10.83 1.17 10.53 1.17 10.17V5.83C1.17 5.47 1.47 5.17 1.83 5.17Z"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
    <path
      d="M12.83 3.17C14.07 4.4 14.83 6.11 14.83 8C14.83 9.89 14.07 11.6 12.83 12.83"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
    <path
      d="M10.59 5.41C11.26 6.07 11.67 6.99 11.67 8C11.67 9.01 11.26 9.93 10.59 10.59"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
  </svg>
)

const MutedIcon = () => (
  <svg
    aria-hidden="true"
    fill="none"
    height="16"
    viewBox="0 0 16 16"
    width="16"
  >
    <path
      d="M1.83 5.17H3.8C3.93 5.17 4.06 5.13 4.16 5.06L8.17 2.5V13.5L4.16 10.94C4.06 10.87 3.93 10.83 3.8 10.83H1.83C1.47 10.83 1.17 10.53 1.17 10.17V5.83C1.17 5.47 1.47 5.17 1.83 5.17Z"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
    <path
      d="M11 6L14.5 9.5M14.5 6L11 9.5"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
  </svg>
)

const FullscreenIcon = () => (
  <svg
    aria-hidden="true"
    fill="none"
    height="16"
    viewBox="0 0 16 16"
    width="16"
  >
    <path
      d="M4.83 3.17H2.83C2.28 3.17 1.83 3.61 1.83 4.17V6.17M11.17 3.17H13.17C13.72 3.17 14.17 3.61 14.17 4.17V6.17M14.17 9.83V11.83C14.17 12.39 13.72 12.83 13.17 12.83H11.17M4.83 12.83H2.83C2.28 12.83 1.83 12.39 1.83 11.83V9.83"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
  </svg>
)

const ExitFullscreenIcon = () => (
  <svg
    aria-hidden="true"
    fill="none"
    height="16"
    viewBox="0 0 16 16"
    width="16"
  >
    <path
      d="M1.83 6.17H3.83C4.39 6.17 4.83 5.72 4.83 5.17V3.17M14.17 6.17H12.17C11.61 6.17 11.17 5.72 11.17 5.17V3.17M11.17 12.83V10.83C11.17 10.28 11.61 9.83 12.17 9.83H14.17M4.83 12.83V10.83C4.83 10.28 4.39 9.83 3.83 9.83H1.83"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
  </svg>
)

const code = `import { Video, VideoCaption, VideoControls, VideoFill, VideoFullscreen, VideoLabel, VideoMedia, VideoMute, VideoOverlay, VideoPlay, VideoPlayer, VideoPointer, VideoShow, VideoThumb, VideoTime, VideoTimeline, VideoTrack, VideoValueText, VideoViewport } from "@minthe/ui/video";

const PlayIcon = () => (
  <svg
    aria-hidden="true"
    fill="none"
    height="16"
    viewBox="0 0 16 16"
    width="16"
  >
    <path
      d="M5.1 1.52C4.33 1.05 3.33 1.61 3.33 2.52V13.48C3.33 14.39 4.33 14.95 5.1 14.48L14.15 9C14.9 8.54 14.9 7.46 14.15 7L5.1 1.52Z"
      fill="currentColor"
    />
  </svg>
);

const PlayLargeIcon = () => (
  <svg
    aria-hidden="true"
    fill="none"
    height="20"
    viewBox="0 0 20 20"
    width="20"
  >
    <path
      d="M6.38 1.9C5.41 1.31 4.17 2.01 4.17 3.15V16.85C4.17 17.99 5.41 18.69 6.38 18.1L17.69 11.25C18.63 10.68 18.63 9.32 17.69 8.75L6.38 1.9Z"
      fill="currentColor"
    />
  </svg>
);

const PauseIcon = () => (
  <svg
    aria-hidden="true"
    fill="none"
    height="16"
    viewBox="0 0 16 16"
    width="16"
  >
    <rect
      fill="currentColor"
      height="12"
      rx="1.25"
      width="3.5"
      x="3.25"
      y="2"
    />
    <rect
      fill="currentColor"
      height="12"
      rx="1.25"
      width="3.5"
      x="9.25"
      y="2"
    />
  </svg>
);

const VolumeIcon = () => (
  <svg
    aria-hidden="true"
    fill="none"
    height="16"
    viewBox="0 0 16 16"
    width="16"
  >
    <path
      d="M1.83 5.17H3.8C3.93 5.17 4.06 5.13 4.16 5.06L8.17 2.5V13.5L4.16 10.94C4.06 10.87 3.93 10.83 3.8 10.83H1.83C1.47 10.83 1.17 10.53 1.17 10.17V5.83C1.17 5.47 1.47 5.17 1.83 5.17Z"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
    <path
      d="M12.83 3.17C14.07 4.4 14.83 6.11 14.83 8C14.83 9.89 14.07 11.6 12.83 12.83"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
    <path
      d="M10.59 5.41C11.26 6.07 11.67 6.99 11.67 8C11.67 9.01 11.26 9.93 10.59 10.59"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
  </svg>
);

const MutedIcon = () => (
  <svg
    aria-hidden="true"
    fill="none"
    height="16"
    viewBox="0 0 16 16"
    width="16"
  >
    <path
      d="M1.83 5.17H3.8C3.93 5.17 4.06 5.13 4.16 5.06L8.17 2.5V13.5L4.16 10.94C4.06 10.87 3.93 10.83 3.8 10.83H1.83C1.47 10.83 1.17 10.53 1.17 10.17V5.83C1.17 5.47 1.47 5.17 1.83 5.17Z"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
    <path
      d="M11 6L14.5 9.5M14.5 6L11 9.5"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
  </svg>
);

const FullscreenIcon = () => (
  <svg
    aria-hidden="true"
    fill="none"
    height="16"
    viewBox="0 0 16 16"
    width="16"
  >
    <path
      d="M4.83 3.17H2.83C2.28 3.17 1.83 3.61 1.83 4.17V6.17M11.17 3.17H13.17C13.72 3.17 14.17 3.61 14.17 4.17V6.17M14.17 9.83V11.83C14.17 12.39 13.72 12.83 13.17 12.83H11.17M4.83 12.83H2.83C2.28 12.83 1.83 12.39 1.83 11.83V9.83"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
  </svg>
);

const ExitFullscreenIcon = () => (
  <svg
    aria-hidden="true"
    fill="none"
    height="16"
    viewBox="0 0 16 16"
    width="16"
  >
    <path
      d="M1.83 6.17H3.83C4.39 6.17 4.83 5.72 4.83 5.17V3.17M14.17 6.17H12.17C11.61 6.17 11.17 5.72 11.17 5.17V3.17M11.17 12.83V10.83C11.17 10.28 11.61 9.83 12.17 9.83H14.17M4.83 12.83V10.83C4.83 10.28 4.39 9.83 3.83 9.83H1.83"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
  </svg>
);

<Video className="w-full max-w-160">
  <VideoPlayer aria-label="Big Buck Bunny">
    <VideoViewport>
      <VideoMedia poster="/video/bunny-poster.jpg">
        <source src="/video/bunny.mp4" type="video/mp4" />
      </VideoMedia>
      <VideoOverlay>
        <PlayLargeIcon />
        <VideoLabel>Play</VideoLabel>
      </VideoOverlay>
    </VideoViewport>
    <VideoControls>
      <VideoPlay>
        <VideoShow when="paused">
          <PlayIcon />
          <VideoLabel>Play</VideoLabel>
        </VideoShow>
        <VideoShow when="playing">
          <PauseIcon />
          <VideoLabel>Pause</VideoLabel>
        </VideoShow>
      </VideoPlay>
      <VideoTime />
      <VideoTimeline>
        <VideoTrack>
          <VideoPointer />
          <VideoFill />
        </VideoTrack>
        <VideoThumb>Position</VideoThumb>
        <VideoValueText>
          <VideoTime spoken /> of <VideoTime spoken type="duration" />
        </VideoValueText>
      </VideoTimeline>
      <VideoTime type="duration" />
      <VideoMute>
        <VideoShow when="unmuted">
          <VolumeIcon />
          <VideoLabel>Mute</VideoLabel>
        </VideoShow>
        <VideoShow when="muted">
          <MutedIcon />
          <VideoLabel>Unmute</VideoLabel>
        </VideoShow>
      </VideoMute>
      <VideoFullscreen>
        <VideoShow when="windowed">
          <FullscreenIcon />
          <VideoLabel>Full screen</VideoLabel>
        </VideoShow>
        <VideoShow when="fullscreen">
          <ExitFullscreenIcon />
          <VideoLabel>Exit full screen</VideoLabel>
        </VideoShow>
      </VideoFullscreen>
    </VideoControls>
  </VideoPlayer>
  <VideoCaption>
    Big Buck Bunny by Blender Foundation, CC BY 3.0.
  </VideoCaption>
</Video>`

export function VideoPlayground() {
  return (
    <PlaygroundPanel
      ariaLabel="Video playground preview"
      language="tsx"
      code={code}
      preview={
        <Video className="w-full max-w-160">
          <VideoPlayer aria-label="Big Buck Bunny">
            <VideoViewport>
              <VideoMedia poster="/video/bunny-poster.jpg">
                <source src="/video/bunny.mp4" type="video/mp4" />
              </VideoMedia>
              <VideoOverlay>
                <PlayLargeIcon />
                <VideoLabel>Play</VideoLabel>
              </VideoOverlay>
            </VideoViewport>
            <VideoControls>
              <VideoPlay>
                <VideoShow when="paused">
                  <PlayIcon />
                  <VideoLabel>Play</VideoLabel>
                </VideoShow>
                <VideoShow when="playing">
                  <PauseIcon />
                  <VideoLabel>Pause</VideoLabel>
                </VideoShow>
              </VideoPlay>
              <VideoTime />
              <VideoTimeline>
                <VideoTrack>
                  <VideoPointer />
                  <VideoFill />
                </VideoTrack>
                <VideoThumb>Position</VideoThumb>
                <VideoValueText>
                  <VideoTime spoken /> of <VideoTime spoken type="duration" />
                </VideoValueText>
              </VideoTimeline>
              <VideoTime type="duration" />
              <VideoMute>
                <VideoShow when="unmuted">
                  <VolumeIcon />
                  <VideoLabel>Mute</VideoLabel>
                </VideoShow>
                <VideoShow when="muted">
                  <MutedIcon />
                  <VideoLabel>Unmute</VideoLabel>
                </VideoShow>
              </VideoMute>
              <VideoFullscreen>
                <VideoShow when="windowed">
                  <FullscreenIcon />
                  <VideoLabel>Full screen</VideoLabel>
                </VideoShow>
                <VideoShow when="fullscreen">
                  <ExitFullscreenIcon />
                  <VideoLabel>Exit full screen</VideoLabel>
                </VideoShow>
              </VideoFullscreen>
            </VideoControls>
          </VideoPlayer>
          <VideoCaption>
            Big Buck Bunny by Blender Foundation, CC BY 3.0.
          </VideoCaption>
        </Video>
      }
    />
  )
}
