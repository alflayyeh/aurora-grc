import { cn } from "../../lib/utils"

export const Toast = ({ className, children, ...props }: any) => (
  <div
    className={cn(
      "group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-lg border p-6 pr-8 shadow-lg transition-all",
      className
    )}
    {...props}
  >
    {children}
  </div>
)

export const ToastAction = ({ className, children, ...props }: any) => (
  <button
    className={cn(
      "inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
      className
    )}
    {...props}
  >
    {children}
  </button>
)

export const ToastClose = ({ className, children, ...props }: any) => (
  <button
    className={cn(
      "absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity hover:text-foreground focus:opacity-100 focus:outline-none focus:ring-2 group-hover:opacity-100",
      className
    )}
    {...props}
  >
    {children}
  </button>
)

export const ToastTitle = ({ className, children, ...props }: any) => (
  <div
    className={cn("text-sm font-semibold", className)}
    {...props}
  >
    {children}
  </div>
)

export const ToastDescription = ({ className, children, ...props }: any) => (
  <div
    className={cn("text-sm opacity-90", className)}
    {...props}
  >
    {children}
  </div>
)

export const ToastViewport = ({ className, children, ...props }: any) => (
  <div
    className={cn(
      "fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]",
      className
    )}
    {...props}
  >
    {children}
  </div>
)

export const ToastProvider = ({ className, children, ...props }: any) => (
  <div
    className={cn("", className)}
    {...props}
  >
    {children}
  </div>
)
