import { ImageCaptionDemo } from "@/components/examples/image/caption"
import { ImageFrameDemo } from "@/components/examples/image/frame"
import { ImageZoomDemo } from "@/components/examples/image/zoom"
import { exampleSources } from "@/components/examples/generated-sources"
import { ImagePlayground } from "@/components/playgrounds/image"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "image",
  title: "Image",
  description:
    "A content image with Mentha corners, an optional sunken frame, an optional caption, and an optional click-to-zoom viewer.",
  group: "Components",
  playground: <ImagePlayground />,
  examples: [
    {
      id: "caption",
      title: "With a caption",
      description:
        "A plain image with Mentha corners and a caption under it.",
      render: <ImageCaptionDemo />,
      code: exampleSources["image/caption"],
    },
    {
      id: "frame",
      title: "Framed",
      description: "frame draws a sunken box around the image.",
      render: <ImageFrameDemo />,
      code: exampleSources["image/frame"],
    },
    {
      id: "zoom",
      title: "Click to zoom",
      description:
        "Click the image to open it full screen. ImageLightbox adds the viewer, and Tab reaches the expand button.",
      render: <ImageZoomDemo />,
      code: exampleSources["image/zoom"],
    },
  ],
  anatomy: `<Image className="w-full max-w-120" frame>
  <ImageMedia>
    <ImageLightboxRoot>
      <ImageLightboxTrigger>
        <img
          alt="Loops settings panel"
          height={464}
          src="/loops.jpg"
          width={1086}
        />
      </ImageLightboxTrigger>
      <ImageLightboxExpand aria-label="Expand image: Loops settings panel">
        <ExpandIcon />
      </ImageLightboxExpand>
      <ImageLightboxPortal>
        <ImageLightboxBackdrop />
        <ImageLightboxContent aria-label="Loops settings panel">
          <ImageLightboxViewport />
          <ImageLightboxActions>
            <ImageLightboxZoomOut aria-label="Zoom out">
              <Minus />
            </ImageLightboxZoomOut>
            <ImageLightboxZoomIn aria-label="Zoom in">
              <Plus />
            </ImageLightboxZoomIn>
            <ImageLightboxClose aria-label="Close">
              <Cross />
            </ImageLightboxClose>
          </ImageLightboxActions>
        </ImageLightboxContent>
      </ImageLightboxPortal>
    </ImageLightboxRoot>
  </ImageMedia>
  <ImageCaption>
    Loops run on a schedule or in response to an event.
  </ImageCaption>
</Image>`,
  props: [
    {
      part: "Image.Root",
      props: [
        {
          name: "frame",
          type: "boolean",
          default: "false",
          description:
            "A sunken frame with a 10px radius and 4px padding; the image radius stays 6px.",
        },
      ],
    },
    {
      part: "ImageLightbox.Root",
      props: [
        {
          name: "dir",
          type: '"ltr" | "rtl"',
          description:
            'Pass "rtl" on right-to-left pages; without it, the viewer navigates the wrong way.',
        },
        {
          name: "viewTransition",
          type: "boolean | LightboxViewTransitionPreset",
          default: '"snappy"',
          description: "Passed to the viewer root.",
        },
        {
          name: "...props",
          type: "Lightbox.Root props",
          description:
            "Other viewer props, such as handle, open, onOpenChange. Scrolls the trigger into view when opening completes.",
        },
      ],
    },
    {
      part: "ImageLightbox.Expand",
      props: [
        {
          name: "aria-label",
          type: "string",
          required: true,
          description:
            "Required in practice, not by type. The keyboard path; hidden until focused.",
        },
      ],
    },
    {
      part: "ImageLightbox.Content",
      props: [
        {
          name: "aria-label",
          type: "string",
          required: true,
          description: "Names the dialog.",
        },
      ],
    },
    {
      part: "ImageLightbox.Viewport",
      props: [
        {
          name: "src, srcSet, sizes, alt",
          type: "string",
          description:
            "A larger file for the viewer; without them, it shows the page image. Names the viewer from its alt or the page image's alt.",
        },
        {
          name: "width, height",
          type: "number",
          description:
            "The larger file's size. Pass both, or the viewer uses the page image's size.",
        },
      ],
    },
    {
      part: "Shared by several parts",
      props: [
        {
          name: "aria-label",
          type: "string",
          required: true,
          description:
            "ImageLightbox.Close, ZoomIn, ZoomOut: ghost small square buttons; the zoom buttons hide below 768px.",
        },
      ],
    },
  ],
  keys: [
    { keys: "Enter Space", action: "Opens the viewer from the focused expand button" },
    { keys: "+ -", action: "Zooms in or out" },
    { keys: "0", action: "Resets the zoom" },
    { keys: "↑ ↓ ← →", action: "Pans a zoomed image" },
    { keys: "Esc", action: "Closes the viewer and returns focus to the expand button" },
  ],
  lintContract: {
    intro:
      "Each part checks its className against this table. Anything else fails, and the message names what to change.",
    rows: [
      {
        part: "Root",
        accepts: ["w-*", "min-w-*", "max-w-*", "m-*", "order-*", "self-*", "col-*"],
        lookWith: [],
      },
    ],
  },
  accessibility: [
    "The viewer dialog runs the zoom viewer. A click on the page image opens it; keyboard users get Expand, which shows only while focused.",
  ],
  gotchas: [
    "The caption names the figure but does not replace alt. Use alt=\"\" for a decorative image.",
    "Light and dark pairs: put both images in one ImageLightboxTrigger with dark:hidden and hidden dark:block. The viewer opens the visible one, with one expand button.",
    "Give the page img a width and height, or the open morph has no box before the file loads and can collapse.",
    "Inside a link the image does not zoom: the trigger ignores pointer events and the expand button is hidden.",
    "Clicking the empty area around the image in the viewer closes it, like the backdrop.",
    "In light mode, the caption's text-main-weak is below 4.5:1 on the frame, a known token issue.",
  ],
  patterns: [
    {
      title: "Light and dark images",
      description:
        "Put both images in one trigger and use the larger file in the viewport.",
      code: `<Image className="w-full">
  <ImageMedia>
    <img alt="Dashboard" className="dark:hidden" height={540} src={light} width={960} />
    <img alt="Dashboard" className="hidden dark:block" height={540} src={dark} width={960} />
  </ImageMedia>
</Image>

<ImageLightboxViewport height={1440} src="/dashboard@2x.png" width={2560} />`,
    },
  ],
})
