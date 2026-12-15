import { useEffect, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'

interface DialogProps {
  title: string
  close: () => void
  children: ReactNode
  wide?: boolean
  onArrow?: (step: number) => void
}

export function Dialog({ title, close, children, wide, onArrow }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return (
    <dialog
      ref={ref}
      aria-labelledby="dialog-heading"
      onCancel={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') onArrow?.(-1)
        if (e.key === 'ArrowRight') onArrow?.(1)
      }}
      className={
        'm-auto w-[92vw] rounded-[32px] border border-ice/40 bg-ink text-ice ' +
        (wide ? 'max-w-5xl' : 'max-w-lg')
      }
    >
      <div className="p-6 md:p-9">
        <div className="mb-6 flex items-center justify-between gap-4">
          <h2 className="text-2xl font-black uppercase leading-none sm:text-4xl" id="dialog-heading">
            {title}
          </h2>
          <button className="round-btn" aria-label="Close" onClick={close}>
            <X size={22} />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}
