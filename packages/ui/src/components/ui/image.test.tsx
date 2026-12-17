import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"
import { Image } from "./image"

const SRC =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='9'%3E%3Crect width='16' height='9' fill='%234CBBA5'/%3E%3C/svg%3E"

describe("Image", () => {
  it("opens and closes a zoom dialog on click and Escape", async () => {
    const user = userEvent.setup()
    render(<Image src={SRC} alt="Architecture diagram" caption="Overview" />)

    expect(screen.getByRole("img", { name: "Architecture diagram" })).toBeInTheDocument()
    expect(screen.getByText("Overview")).toHaveAttribute(
      "data-slot",
      "image-caption"
    )

    const trigger = screen.getByRole("button", {
      name: "Zoom image: Architecture diagram",
    })
    await user.click(trigger)
    expect(await screen.findByRole("dialog")).toBeInTheDocument()

    await user.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  })

  it("renders a non-interactive image when zoom is disabled", () => {
    render(<Image src={SRC} alt="Static diagram" zoom={false} />)

    expect(screen.getByRole("img", { name: "Static diagram" })).toHaveAttribute(
      "data-slot",
      "image-img"
    )
    expect(
      screen.queryByRole("button", { name: /Zoom image/ })
    ).not.toBeInTheDocument()
  })

  it("supports frame styling and a custom zoom label", () => {
    render(
      <Image
        src={SRC}
        alt="Chart"
        frame
        zoomLabel="Enlarge chart"
      />
    )

    expect(document.querySelector('[data-slot="image"]')).toHaveAttribute(
      "data-frame",
      ""
    )
    expect(document.querySelector('[data-slot="image-media"]')).toHaveClass(
      "bg-muted",
      "p-2"
    )
    expect(
      screen.getByRole("button", { name: "Enlarge chart" })
    ).toBeInTheDocument()
  })
})
