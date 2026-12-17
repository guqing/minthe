import { VideoLoopDemo } from "@/components/examples/video/loop"
import { VideoPlayerDemo } from "@/components/examples/video/player"
import { VideoYoutubeDemo } from "@/components/examples/video/youtube"
import { exampleSources } from "@/components/examples/generated-sources"
import { VideoPlayground } from "@/components/playgrounds/video"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "video",
  title: "Video",
  description:
    "A video with Mentha's own controls on Video.js 10, a light GIF-style loop without Video.js, and a click-to-load facade for YouTube, Vimeo, and Loom.",
  group: "Components",
  playground: <VideoPlayground />,
  examples: [
    {
      id: "player",
      title: "Captions and volume",
      description:
        "A <track> with Video.Captions adds a captions button, and Video.VolumeGroup opens a volume slider above the mute button.",
      render: <VideoPlayerDemo />,
      code: exampleSources["video/player"],
    },
    {
      id: "loop",
      title: "Loop",
      description:
        "A muted GIF-style loop without Video.js. It plays once half of it is on screen, unless the system asks for less motion. A pause button stops it.",
      render: <VideoLoopDemo />,
      code: exampleSources["video/loop"],
    },
    {
      id: "youtube",
      title: "YouTube facade",
      description:
        "A poster and play button for a YouTube, Vimeo, or Loom link. The provider player loads only after the click.",
      render: <VideoYoutubeDemo />,
      code: exampleSources["video/youtube"],
    },
  ],
  anatomy: `<Video>
  <VideoPlayer aria-label="Mint leaf">
    <VideoViewport>
      <VideoMedia poster="/leaf.jpg">
        <source src="/leaf.mp4" type="video/mp4" />
      </VideoMedia>
      <VideoOverlay>
        <PlayIcon20 />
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
  <VideoCaption>Light moves across a mint leaf.</VideoCaption>
</Video>`,
  props: [
    {
      part: "Video.Player",
      props: [
        {
          name: "aria-label",
          type: "string",
          required: true,
          description: "Required in practice, not by type. Names the player group.",
        },
      ],
    },
    {
      part: "Video.Viewport",
      props: [
        {
          name: "aspectRatio",
          type: "number | string",
          description:
            'A number (1.5) or a CSS ratio string ("4/3"); defaults to 16/9. Reserved before metadata arrives, so the page does not jump.',
        },
      ],
    },
    {
      part: "Video.Media",
      props: [
        {
          name: "src, poster, preload, muted, loop, crossOrigin",
          type: "native",
          description:
            'Attributes of the <video> element. preload is "metadata" without a poster; with one, it switches from "none" to "metadata" once the player is within 200px of the viewport, so the duration shows before play. <source> and <track> go in children; controls is not accepted.',
        },
        {
          name: "autoPlay",
          type: "boolean",
          default: "false",
          description:
            "Starts in JavaScript when visible, never under reduced motion, and pauses offscreen. Pass muted.",
        },
      ],
    },
    {
      part: "Video.Time",
      props: [
        {
          name: "type",
          type: '"current" | "duration" | "remaining"',
          default: '"current"',
          description:
            '"duration" and "remaining" show 0:00 until metadata arrives. Hours appear only from one hour. Hidden for a live duration.',
        },
        {
          name: "spoken",
          type: "boolean",
          default: "false",
          description:
            "Long form through Intl.DurationFormat in the nearest lang, for ValueText. While the duration is unknown, the thumb gets no aria-valuetext.",
        },
      ],
    },
    {
      part: "Video.Show",
      props: [
        {
          name: "when",
          type: '"paused" | "playing" | "ended" | "muted" | "unmuted" | "fullscreen" | "windowed" | "captions-on" | "captions-off" | "live" | "error" | "fast"',
          description: "Renders children only in that state.",
        },
      ],
    },
    {
      part: "VideoEmbed.Player",
      props: [
        {
          name: "src, title",
          type: "string",
          required: true,
          description:
            "src takes any YouTube, Vimeo, or Loom URL; title goes on the iframe.",
        },
        {
          name: "aspectRatio",
          type: "number | string",
          description:
            "Defaults to 16/9; a /shorts/ link defaults to 9/16 and reserves a vertical box; narrow VideoEmbed.Root with a max width.",
        },
      ],
    },
    {
      part: "VideoEmbed.Poster",
      props: [
        {
          name: "src",
          type: "string",
          description:
            "Optional for YouTube: Mentha falls back to YouTube's own thumbnail, trying the largest size first, and requests it without a referrer. Required for Vimeo and Loom.",
        },
      ],
    },
    {
      part: "VideoLoop.Player",
      props: [
        {
          name: "aspectRatio",
          type: "number | string",
          description: "Defaults to 16/9.",
        },
      ],
    },
    {
      part: "VideoLoop.Media",
      props: [
        {
          name: "src, poster, preload, aria-label",
          type: "native",
          description:
            "Attributes of the <video> element. Always muted, looping, and inline, so autoPlay, controls, loop, muted, and playsInline are not accepted. aria-label describes the clip.",
        },
      ],
    },
    {
      part: "VideoLoop.Show",
      props: [
        {
          name: "when",
          type: '"playing" | "paused"',
          description: "Swaps the toggle's icon and label.",
        },
      ],
    },
  ],
  keys: [
    {
      keys: "Space",
      action: "Plays or pauses; held, plays at 2× until released",
    },
    { keys: "K", action: "Plays or pauses" },
    { keys: "J L", action: "Seeks back or forward 10 seconds" },
    { keys: "← →", action: "Seeks back or forward 5 seconds" },
    {
      keys: "↑ ↓ + -",
      action: "Turns the volume up or down by 5%",
    },
    { keys: "M", action: "Mutes or unmutes" },
    { keys: "F", action: "Enters or leaves full screen" },
    { keys: "C", action: "Turns captions on or off" },
    { keys: "< >", action: "Slows down or speeds up playback" },
    { keys: ", .", action: "Steps one frame back or forward while paused" },
    { keys: "0 to 9", action: "Seeks to 0% through 90% of the video" },
    { keys: "Home End", action: "Seeks to the start or the end" },
  ],
  stylingHooks: [
    { name: "data-paused", description: "The player is paused." },
    { name: "data-playing", description: "The player is playing." },
    { name: "data-started", description: "Playback has started." },
    { name: "data-ended", description: "Playback reached the end." },
    { name: "data-muted", description: "Volume is zero." },
    { name: "data-fullscreen", description: "The player is full screen." },
    { name: "data-captions", description: "Captions are on." },
    { name: "data-buffering", description: "The media is buffering." },
    { name: "data-error", description: "The media failed." },
    { name: "data-live", description: "The duration is live." },
    { name: "data-idle", description: "Controls hide after two seconds without pointer movement." },
    { name: "data-active", description: "Recent pointer or keyboard activity." },
    { name: "data-volume-flash", description: "Volume keys flashed the indicator." },
    { name: "data-fast", description: "Space is held for 2× playback." },
  ],
  lintContract: {
    intro:
      "Each part checks its className against this table. Anything else fails, and the message names what to change.",
    rows: [
      {
        part: "Root",
        accepts: [
          "w-*",
          "min-w-*",
          "max-w-*",
          "m-*",
          "order-*",
          "self-*",
          "col-*",
        ],
        lookWith: [],
      },
    ],
  },
  accessibility: [
    "Hotkeys work only while focus is inside the player; a focused button or slider keeps its own keys, and fields keep their typing.",
    "Pointer focus shows no ring on the player, even after hotkeys; Tab brings it back.",
  ],
  gotchas: [
    "Video.Root and VideoEmbed.Root always draw the sunken frame (sunken-1, 4px padding, 10px radius); there is no unframed variant.",
    "For a volume popup, wrap Video.Mute and Video.VolumePopup (holding <Video.Volume orientation=\"vertical\">) in Video.VolumeGroup. It opens on hover, on keyboard focus of the mute button, and while dragging. On touch the button only mutes, and on iOS Video.Volume renders nothing because pages cannot set volume. A horizontal Video.Volume in the bar also works.",
    "Volume keys flash data-volume-flash on the player, open the VolumePopup, and render Video.VolumeIndicator's children for a second (typically an icon and Video.VolumeLevel, a localized percentage).",
    "Volume 0 counts as muted, and unmuting from there restores 25%.",
    "A click on the video toggles play, a double-click toggles full screen. Holding Space sets data-fast and Show when=\"fast\" for a \"2×\" badge.",
    "While playing in full screen, the controls and cursor hide after 2 seconds without pointer movement (data-idle; data-active marks recent activity). Keyboard focus in the bar keeps it visible.",
    "Video.js labels are overridden, so every string comes from your children. Size control icons 16px and overlay icons 20px.",
    "Video.Overlay shows while paused; with Video.Controls it stays hidden from first play until the video ends. Without Video.Controls it is the pause button: it stays in the tab order and shows while the pointer moves or it has focus. Swap its icon and label with Video.Show.",
    "Video.Pointer inside Video.Track shades the track up to the pointer, showing where a click will seek.",
    "The timeline and volume rows stay left to right in right-to-left layouts, as in Video.js.",
    "Video.Fullscreen hides itself when the browser cannot go full screen; on iPhone, the native player takes over.",
    'Captions are native <track> only. Video.Captions shows one track (browser language first) and sets aria-pressed, so label it "Captions", not "Turn on captions".',
    'A bad src, or every <source> failing, shows Video.Error (a role="status" region) and disables the controls.',
    "State lands as data-paused, data-playing, data-started, data-ended, data-muted, data-fullscreen, data-captions, data-buffering, data-error, and data-live on Video.Player.",
    "VideoEmbed mounts the provider iframe on click, with the provider's own controls, and focuses it.",
    "parseVideoUrl returns null for unknown links, Vimeo showcases, and albums. Render VideoEmbed.Error for that case.",
    "The parser keeps the player params a pasted link sets (YouTube end, loop, mute, rel, cc_load_policy, cc_lang_pref, hl, color, iv_load_policy; Vimeo title, byline, portrait, color, dnt, loop, muted, quality, speed, texttrack; Loom hide_owner, hide_share, hide_title, hide_speed, hideEmbedTopBar) in params, and drops autoplay and controls, which the facade owns.",
    "On iPhone a YouTube facade may need a second tap, because playing on the first would mean loading YouTube before the click.",
    "An .m3u8 source plays natively where the browser supports HLS and through Video.js's HLS engine, loaded on demand, elsewhere. That engine plays fMP4 (CMAF) only; an MPEG-TS stream there shows Video.Error.",
    "VideoLoop plays once half of it is on screen, pauses when it leaves, stays paused under reduced motion, and remembers a user's pause. VideoLoop.Toggle shows while paused, and while playing on hover or focus. A click on the video also pauses it.",
  ],
  patterns: [
    {
      title: "GIF-style loop",
      description: "A GIF-style loop with a pause button, no Video.js.",
      code: `<VideoLoop className="w-full max-w-160">
  <VideoLoopPlayer>
    <VideoLoopMedia
      aria-label="Dragging a row to reorder"
      src="/demo.mp4"
    />
    <VideoLoopToggle>
      <VideoLoopShow when="playing">
        <PauseIcon20 />
        <VideoLoopLabel>Pause animation</VideoLoopLabel>
      </VideoLoopShow>
      <VideoLoopShow when="paused">
        <PlayIcon20 />
        <VideoLoopLabel>Play animation</VideoLoopLabel>
      </VideoLoopShow>
    </VideoLoopToggle>
  </VideoLoopPlayer>
  <VideoLoopCaption>Drag a row to reorder it.</VideoLoopCaption>
</VideoLoop>`,
    },
    {
      title: "YouTube facade with a caption",
      code: `<VideoEmbed className="w-full max-w-160">
  <VideoEmbedPlayer
    src="https://youtu.be/aqz-KE-bpKQ?t=42"
    title="Product tour"
  >
    <VideoEmbedPoster />
    <VideoEmbedPlay>
      <PlayIcon20 />
      <VideoEmbedLabel>Play</VideoEmbedLabel>
    </VideoEmbedPlay>
    <VideoEmbedError>
      This link is not a YouTube, Vimeo, or Loom video.
    </VideoEmbedError>
  </VideoEmbedPlayer>
  <VideoEmbedCaption>
    Loads from YouTube when you press play.
  </VideoEmbedCaption>
</VideoEmbed>`,
    },
  ],
})
