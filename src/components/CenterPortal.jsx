// src/components/CenterPortal.jsx
import { createPortal } from "react-dom"

export default function CenterPortal({ children }) {
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {children}
    </div>,
    document.body
  )
}
