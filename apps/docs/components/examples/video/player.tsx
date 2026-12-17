"use client"

import {
  Captions,
  Maximize,
  Minimize,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react"
import {
  Video,
  VideoCaption,
  VideoCaptions,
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
  VideoVolume,
  VideoVolumeGroup,
  VideoVolumePopup,
} from "@minthe/ui/video"

export function VideoPlayerDemo() {
  return (
    <Video className="w-full max-w-160">
      <VideoPlayer aria-label="Big Buck Bunny">
        <VideoViewport>
          <VideoMedia poster="/video/bunny-poster.jpg">
            <source src="/video/bunny.mp4" type="video/mp4" />
            <track
              kind="captions"
              label="Español"
              src="/video/bunny.es.vtt"
              srcLang="es"
            />
          </VideoMedia>
          <VideoOverlay>
            <Play aria-hidden="true" size={20} />
            <VideoLabel>Play</VideoLabel>
          </VideoOverlay>
        </VideoViewport>
        <VideoControls>
          <VideoPlay>
            <VideoShow when="paused">
              <Play aria-hidden="true" size={16} />
              <VideoLabel>Play</VideoLabel>
            </VideoShow>
            <VideoShow when="playing">
              <Pause aria-hidden="true" size={16} />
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
          <VideoCaptions>
            <Captions aria-hidden="true" size={16} />
            <VideoLabel>Captions</VideoLabel>
          </VideoCaptions>
          <VideoVolumeGroup>
            <VideoMute>
              <VideoShow when="unmuted">
                <Volume2 aria-hidden="true" size={16} />
                <VideoLabel>Mute</VideoLabel>
              </VideoShow>
              <VideoShow when="muted">
                <VolumeX aria-hidden="true" size={16} />
                <VideoLabel>Unmute</VideoLabel>
              </VideoShow>
            </VideoMute>
            <VideoVolumePopup>
              <VideoVolume orientation="vertical">
                <VideoTrack>
                  <VideoFill />
                </VideoTrack>
                <VideoThumb>Volume</VideoThumb>
              </VideoVolume>
            </VideoVolumePopup>
          </VideoVolumeGroup>
          <VideoFullscreen>
            <VideoShow when="windowed">
              <Maximize aria-hidden="true" size={16} />
              <VideoLabel>Full screen</VideoLabel>
            </VideoShow>
            <VideoShow when="fullscreen">
              <Minimize aria-hidden="true" size={16} />
              <VideoLabel>Exit full screen</VideoLabel>
            </VideoShow>
          </VideoFullscreen>
        </VideoControls>
      </VideoPlayer>
      <VideoCaption>
        Big Buck Bunny by Blender Foundation, CC BY 3.0.
      </VideoCaption>
    </Video>
  )
}
