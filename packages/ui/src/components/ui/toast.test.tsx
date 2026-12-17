import { act, render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, describe, expect, it, vi } from "vitest"
import {
  Toast,
  ToastClose,
  ToastContent,
  ToastDescription,
  ToastPortal,
  ToastProvider,
  ToastTitle,
  ToastViewport,
  Toaster,
  toast,
  useToastManager,
} from "./toast"

afterEach(() => {
  act(() => {
    toast.close()
  })
})

function Demo() {
  return (
    <ToastProvider timeout={0}>
      <Toaster />
      <button
        type="button"
        onClick={() =>
          toast.add({
            title: "Saved",
            description: "Your changes are live.",
          })
        }
      >
        Show toast
      </button>
    </ToastProvider>
  )
}

describe("Toast", () => {
  it("opens a toast with title and description", async () => {
    const user = userEvent.setup()
    render(<Demo />)

    expect(screen.queryByText("Saved")).not.toBeInTheDocument()
    await user.click(screen.getByRole("button", { name: "Show toast" }))

    expect(await screen.findByText("Saved")).toBeInTheDocument()
    expect(screen.getByText("Your changes are live.")).toBeInTheDocument()
    expect(
      screen.getByRole("region", { name: "Notifications" })
    ).toBeInTheDocument()
    expect(
      screen.getByRole("dialog", { name: "Saved" })
    ).toBeInTheDocument()
    expect(document.querySelector('[data-slot="toast"]')).toBeInTheDocument()
    expect(
      document.querySelector('[data-slot="toast-title"]')
    ).toHaveTextContent("Saved")
    expect(
      document.querySelector('[data-slot="toast-description"]')
    ).toHaveTextContent("Your changes are live.")
  })

  it("closes on Escape when the toast is focused", async () => {
    const user = userEvent.setup()
    render(<Demo />)

    await user.click(screen.getByRole("button", { name: "Show toast" }))
    await screen.findByText("Saved")
    const toastElement = document.querySelector(
      '[data-slot="toast"]'
    ) as HTMLElement
    toastElement.focus()
    expect(toastElement).toHaveFocus()

    await user.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByText("Saved")).not.toBeInTheDocument()
    )
  })

  it("closes from the close button", async () => {
    const user = userEvent.setup()
    render(<Demo />)

    await user.click(screen.getByRole("button", { name: "Show toast" }))
    await screen.findByText("Saved")
    const toastElement = document.querySelector(
      '[data-slot="toast"]'
    ) as HTMLElement
    toastElement.focus()
    const closeButton = await screen.findByRole("button", {
      name: "Close notification",
    })

    await user.click(closeButton)
    await waitFor(() =>
      expect(screen.queryByText("Saved")).not.toBeInTheDocument()
    )
  })

  it("renders actions and invokes their click handler", async () => {
    const user = userEvent.setup()
    const onUndo = vi.fn()

    function ActionDemo() {
      return (
        <ToastProvider timeout={0}>
          <Toaster />
          <button
            type="button"
            onClick={() =>
              toast.add({
                title: "Page deleted",
                description: "The page was removed.",
                actionProps: {
                  children: "Undo",
                  onClick: onUndo,
                },
              })
            }
          >
            Delete
          </button>
        </ToastProvider>
      )
    }

    render(<ActionDemo />)
    await user.click(screen.getByRole("button", { name: "Delete" }))

    const action = await screen.findByRole("button", { name: "Undo" })
    expect(action).toHaveAttribute("data-slot", "toast-action")
    await user.click(action)
    expect(onUndo).toHaveBeenCalledOnce()
  })

  it("updates and closes toasts through the toast API", async () => {
    const user = userEvent.setup()
    render(<Demo />)

    let id = ""
    act(() => {
      id = toast.add({ title: "Uploading", description: "0%" })
    })
    expect(await screen.findByText("Uploading")).toBeInTheDocument()

    act(() => {
      toast.update(id, { title: "Uploaded", description: "100%" })
    })
    expect(await screen.findByText("Uploaded")).toBeInTheDocument()
    expect(screen.getByText("100%")).toBeInTheDocument()

    act(() => {
      toast.close(id)
    })
    await waitFor(() =>
      expect(screen.queryByText("Uploaded")).not.toBeInTheDocument()
    )
  })

  it("renders custom Toast parts inside a provider", async () => {
    const user = userEvent.setup()

    function CustomToaster() {
      const { toasts } = useToastManager()
      return (
        <ToastPortal>
          <ToastViewport>
            {toasts.map((toastItem) => (
              <Toast key={toastItem.id} toast={toastItem}>
                <ToastContent>
                  <ToastTitle />
                  <ToastDescription />
                  <ToastClose />
                </ToastContent>
              </Toast>
            ))}
          </ToastViewport>
        </ToastPortal>
      )
    }

    render(
      <ToastProvider timeout={0}>
        <CustomToaster />
        <button
          type="button"
          onClick={() =>
            toast.add({
              title: "Custom toast",
              description: "Rendered with flat parts.",
            })
          }
        >
          Custom
        </button>
      </ToastProvider>
    )

    await user.click(screen.getByRole("button", { name: "Custom" }))
    expect(await screen.findByText("Custom toast")).toBeInTheDocument()
    expect(screen.getByText("Rendered with flat parts.")).toBeInTheDocument()
  })
})
