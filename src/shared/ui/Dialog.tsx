import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router'
import styles from './Dialog.module.css'

interface DialogProps {
  title: string
  children: ReactNode
  wide?: boolean
  paper?: boolean
  onDismiss?: () => void
}

export function Dialog({ title, children, onDismiss, wide = false, paper = false }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const { state, search } = useLocation()
  const navigate = useNavigate()

  async function dismiss() {
    const element = ref.current
    if (!element || element.dataset.closing) return
    element.dataset.closing = 'true'
    await Promise.allSettled(element.getAnimations().map((animation) => animation.finished))
    if (!element.open) return
    if (onDismiss) return onDismiss()

    if (state?.hasOpener) {
      void navigate(-1)
    } else {
      void navigate(
        {
          search:
            state?.portfolio || new URLSearchParams(search).has('project') ? '?portfolio' : '',
        },
        { replace: true },
      )
    }
  }

  useLayoutEffect(() => {
    const element = ref.current!
    const opener = document.activeElement
    element.showModal()
    if (paper) element.focus()
    return () => {
      element.close()
      // History navigation can reset focus after a fragment has been restored.
      if (opener instanceof HTMLElement) {
        requestAnimationFrame(() => {
          if (opener.isConnected && document.activeElement === document.body) {
            opener.focus({ preventScroll: true })
          }
        })
      }
    }
  }, [paper])

  return (
    <dialog
      className={styles.dialog}
      ref={ref}
      aria-label={title}
      data-wide={wide}
      data-paper={paper}
      onCancel={(event) => {
        event.preventDefault()
        dismiss()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) dismiss()
      }}
    >
      {!paper && (
        <button className={styles.close} type="button" aria-label="Закрыть" onClick={dismiss}>
          <span aria-hidden="true" />
        </button>
      )}
      <div className={styles.content}>{children}</div>
    </dialog>
  )
}
