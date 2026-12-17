import { FrameImagePairDemo } from "@/components/examples/frame/image-pair"
import { FrameImageWithCaptionDemo } from "@/components/examples/frame/image-with-caption"
import { FrameMixedContentDemo } from "@/components/examples/frame/mixed-content"
import { exampleSources } from "@/components/examples/generated-sources"
import { FramePlayground } from "@/components/playgrounds/frame"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "frame",
  title: "Frame",
  description:
    "A gray box around an example, a screenshot, or a video, with an optional caption inside the box below the content.",
  group: "Components",
  playground: <FramePlayground />,
  examples: [
    {
      id: "image-with-caption",
      title: "Image with a caption",
      description:
        "A single image fills the frame with no padding. The caption sits inside the box, under the image.",
      render: <FrameImageWithCaptionDemo />,
      code: exampleSources["frame/image-with-caption"],
    },
    {
      id: "mixed-content",
      title: "Mixed content",
      description:
        "Text and other components keep 12px padding and stack with 16px between them.",
      render: <FrameMixedContentDemo />,
      code: exampleSources["frame/mixed-content"],
    },
    {
      id: "image-pair",
      title: "Several images",
      description:
        "Two or more images and nothing else: each fills the width, 4px apart.",
      render: <FrameImagePairDemo />,
      code: exampleSources["frame/image-pair"],
    },
  ],
  anatomy: `<Frame className="w-full max-w-120">
  <FrameContent>
    <img
      alt="The dashboard home page with the analytics panel open"
      className="block h-auto w-full"
      height={720}
      src={screenshot}
      width={1280}
    />
  </FrameContent>
  <FrameCaption>
    The analytics panel. The{" "}
    <Link className="text-14-regular" href="/docs/analytics">
      analytics guide
    </Link>{" "}
    explains each chart.
  </FrameCaption>
</Frame>`,
  props: [
    {
      part: "Root",
      props: [
        {
          name: "...props",
          type: 'ComponentProps<"figure">',
          description: "No variants.",
        },
      ],
    },
    {
      part: "Content",
      props: [
        {
          name: "...props",
          type: 'ComponentProps<"div">',
          description: "Stacks its children 16px apart.",
        },
      ],
    },
    {
      part: "Caption",
      props: [
        {
          name: "...props",
          type: 'ComponentProps<"figcaption">',
          description:
            'Sets dir="auto" unless you pass dir. Editor props such as contentEditable go here.',
        },
      ],
    },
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
    "Only Firefox names the figure from its Caption; Chromium and WebKit read the caption as text. Pass aria-label to Root only when the figure needs a name, and alt on the image.",
  ],
  gotchas: [
    "Put Caption last in Root: HTML allows a figcaption only as the first or last child of a figure.",
    "Content is a one-column grid. An img with its own width and height keeps that size at the inline start; add w-full h-auto to fill the frame. Frame does not center media.",
    "Content pads by 12px and clips to a 6px inner corner. When its only child is an img, picture, video, or iframe, the padding drops to 0: the media sits 4px inside the frame and a Caption follows 4px below. A wrapper around the media (a zoom button, a div) keeps the 12px padding.",
    "Two or more img, picture, or video with nothing else also drop the padding: each fills the width with height: auto (small images scale up), 4px apart. A paragraph, raw text, or an iframe beside them restores the padding and leaves each media element at its own size. Raw text beside a single image keeps the padding too.",
    "Content sets its direct children's block margins to 0, so margins you add there do nothing. Inside .folium or .prose its text follows the surrounding type (including --folium-*); elsewhere it is text-15-regular and text-main-base.",
    "Caption is 14/20. A Link inside renders 15/24 unless you pass className=\"text-14-regular\". Do not end the caption with a period right after the link. Caption p children lose their margins and sit 8px apart, so rendered Markdown works as is.",
    "Long words and URLs wrap. A child that must not wrap, such as a code line, needs its own overflow-x-auto scroller with tabIndex={0}.",
    "Do not nest a Frame in a Frame: both use the same fill, so the inner box has no edge.",
    "Set autoPlay, muted, loop and controls on the video yourself.",
  ],
})
