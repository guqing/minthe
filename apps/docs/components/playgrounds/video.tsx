"use client"

import { Play } from "lucide-react"
import {
  Video,
  VideoCaption,
  VideoControls,
  VideoFill,
  VideoLabel,
  VideoMedia,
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

const code = `import { Video } from "@minthe/ui/video";

<Video className="w-full max-w-160">
  <Video.Player aria-label="Big Buck Bunny">
    <Video.Viewport>
      <Video.Media poster="/video/bunny-poster.jpg">
        <source src="/video/bunny.mp4" type="video/mp4" />
      </Video.Media>
      <Video.Overlay>
        <PlayIcon />
        <VideoLabel>Play</VideoLabel>
      </Video.Overlay>
    </Video.Viewport>
    <Video.Controls>
      <Video.Play>
        <Video.Show when="paused">Play</Video.Show>
        <Video.Show when="playing">Pause</Video.Show>
      </Video.Play>
      <Video.Time />
      <Video.Timeline>
        <Video.Track>
          <Video.Pointer />
          <Video.Fill />
        </Video.Track>
        <Video.Thumb>Position</Video.Thumb>
        <Video.ValueText>
          <Video.Time spoken /> of <Video.Time spoken type="duration" />
        </Video.ValueText>
      </Video.Timeline>
      <Video.Time type="duration" />
    </Video.Controls>
  </Video.Player>
  <Video.Caption>Big Buck Bunny by Blender Foundation.</Video.Caption>
</Video>`

export function VideoPlayground() {
  return (
    <PlaygroundPanel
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
            </VideoControls>
          </VideoPlayer>
          <VideoCaption>Big Buck Bunny by Blender Foundation.</VideoCaption>
        </Video>
      }
    />
  )
}
