import { act, render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, describe, expect, it, vi } from "vitest"
import {
  Toaster,
  toast,
  useToastManager,
  Toast,
  ToastClose,
  ToastContent,
  ToastPortal,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from "./toast"

afterEach(() => {
  act(() => {
    toast.close()
  })
})

function Demo() {
  return (
    <>
      <Toaster />
      <button
        type="button"
        onClick={() => toast("Link copied.")}
      >
        Show toast
      </button>
    </>
  )
}

describe("Toast", () => {
  it("opens a callable toast with card, title, icon and progress", async () => {
    const user = userEvent.setup()
    render(<Demo />)
    expect(screen.queryByText("Link copied.")).not.toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: "Show toast" }))
    expect(await screen.findByText("Link copied.")).toBeInTheDocument()
    expect(
      screen.getByRole("region", { name: "Notifications" })
    ).toBeInTheDocument()
    const root = document.querySelector('[data-component-item="toast"]') as HTMLElement
    expect(root).toHaveAttribute("data-variant", "default")
    expect(root).toHaveAttribute("data-position", "bottom-right")
    expect(
      document.querySelector('[data-component-item="toast-card"]')
    ).toBeInTheDocument()
    expect(
      document.querySelector('[data-component-item="toast-icon"]')
    ).toBeInTheDocument()
    expect(
      document.querySelector('[data-component-item="toast-progress-track"]')
    ).toBeInTheDocument()
  })

  it("renders variant colors and supports action toasts", async () => {
    const user = userEvent.setup()
    const onAction = vi.fn()
    render(
      <>
        <Toaster />
        <button
          type="button"
          onClick={() =>
            toast("Page moved to trash.", {
              action: { label: "Undo", onClick: onAction },
              timeout: 8000,
            })
          }
        >
          Delete page
        </button>
      </>
    )

    await user.click(screen.getByRole("button", { name: "Delete page" }))
    const root = await waitFor(() => {
      const el = document.querySelector('[data-component-item="toast"]')
      expect(el).toBeInTheDocument()
      return el as HTMLElement
    })
    expect(root).toHaveAttribute("role", "alertdialog")
    expect(
      document.querySelector('[data-component-item="toast-progress-track"]')
    ).not.toBeInTheDocument()
    const action = document.querySelector(
      '[data-component-item="toast-action"]'
    ) as HTMLButtonElement
    expect(action).toHaveTextContent("Undo")
    await user.click(action)
    expect(onAction).toHaveBeenCalledOnce()
    expect(
      document.querySelector('[data-component-item="toast-close"]')
    ).toHaveTextContent("Dismiss")
  })

  it("updates a toast in place and closes it through the API", async () => {
    render(
      <>
        <Toaster />
        <button type="button" onClick={() => toast("Uploading", { timeout: 0 })}>
          Upload
        </button>
      </>
    )
    let id = ""
    act(() => {
      id = toast("Uploading 3 images…", { timeout: 0 })
    })
    expect(await screen.findByText("Uploading 3 images…")).toBeInTheDocument()

    act(() => {
      toast.update(id, {
        message: "3 images uploaded.",
        variant: "success",
        timeout: 5000,
      })
    })
    expect(await screen.findByText("3 images uploaded.")).toBeInTheDocument()
    expect(
      document.querySelector('[data-component-item="toast"]')
    ).toHaveAttribute("data-variant", "success")

    act(() => {
      id = toast("Temporary")
    })
    act(() => {
      toast.close(id)
    })
    await waitFor(() =>
      expect(screen.queryByText("Temporary")).not.toBeInTheDocument()
    )
  })

  it("supports custom parts inside a provider", async () => {
    function CustomToaster() {
      const { toasts } = useToastManager()
      return (
        <ToastPortal>
          <ToastViewport>
            {toasts.map((toastItem) => (
              <Toast key={toastItem.id} toast={toastItem as never}>
                <ToastContent>
                  <ToastTitle />
                  <ToastClose aria-label="Close notification" />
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
        <button type="button" onClick={() => toast("Custom toast")}>
          Custom
        </button>
      </ToastProvider>
    )

    await userEvent.setup().click(screen.getByRole("button", { name: "Custom" }))
    expect(await screen.findByText("Custom toast")).toBeInTheDocument()
  })
})
