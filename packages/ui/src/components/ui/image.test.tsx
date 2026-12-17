import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"
import {
  Image,
  ImageCaption,
  ImageLightboxActions,
  ImageLightboxBackdrop,
  ImageLightboxClose,
  ImageLightboxContent,
  ImageLightboxExpand,
  ImageLightboxPortal,
  ImageLightboxRoot,
  ImageLightboxTrigger,
  ImageLightboxViewport,
  ImageMedia,
} from "./image"

const SRC =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='9'%3E%3Crect width='16' height='9' fill='%234CBBA5'/%3E%3C/svg%3E"

describe("Image", () => {
  it("renders a media image with a caption", () => {
    const { container } = render(
      <Image>
        <ImageMedia>
          <img alt="Architecture diagram" src={SRC} />
        </ImageMedia>
        <ImageCaption>Overview</ImageCaption>
      </Image>
    )

    expect(screen.getByRole("img", { name: "Architecture diagram" })).toHaveAttribute(
      "src",
      SRC
    )
    expect(screen.getByText("Overview")).toHaveAttribute(
      "data-slot",
      "image-caption"
    )
    expect(container.querySelector('[data-slot="image"]')).not.toHaveAttribute(
      "data-frame"
    )
  })

  it("opens and closes the zoom dialog", async () => {
    const user = userEvent.setup()
    render(
      <Image frame>
        <ImageMedia>
          <ImageLightboxRoot>
            <ImageLightboxTrigger>
              <img alt="Architecture diagram" src={SRC} />
            </ImageLightboxTrigger>
            <ImageLightboxExpand aria-label="Expand image" />
            <ImageLightboxPortal>
              <ImageLightboxBackdrop />
              <ImageLightboxContent aria-label="Architecture diagram">
                <ImageLightboxViewport />
                <ImageLightboxActions>
                  <ImageLightboxClose aria-label="Close" />
                </ImageLightboxActions>
              </ImageLightboxContent>
            </ImageLightboxPortal>
          </ImageLightboxRoot>
        </ImageMedia>
      </Image>
    )

    expect(
      document.querySelector('[data-slot="image"]')
    ).toHaveAttribute("data-frame")
    await user.click(screen.getByRole("button", { name: "Expand image" }))
    expect(await screen.findByRole("dialog")).toBeInTheDocument()
    expect(document.querySelector('[data-slot="image-lightbox-viewport"]')).toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: "Close" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  })
})
