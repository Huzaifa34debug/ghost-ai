"use client"

import { ReactNode } from "react"

type DialogPatternProps = {
  title?: ReactNode
  description?: ReactNode
  children?: ReactNode
  footer?: ReactNode
}

export default function DialogPattern({ title, description, children, footer }: DialogPatternProps) {
  return (
    <div className="max-w-2xl rounded-lg bg-background border border-border shadow p-4">
      {title ? <h3 className="text-lg font-semibold">{title}</h3> : null}
      {description ? <p className="mt-2 text-sm text-muted-foreground">{description}</p> : null}

      <div className="mt-4">{children}</div>

      {footer ? <div className="mt-4 flex justify-end gap-2">{footer}</div> : null}
    </div>
  )
}
