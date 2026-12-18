"use client";
import { ReactNode, useEffect, useRef } from "react";

interface ModalProps {
  label: string;
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
}

// The native dialog handles Escape, keeps focus inside and returns it on close.
// Children stay mounted while closed, so a form keeps what was typed.
const Modal = ({ label, isOpen, onClose, children }: ModalProps) => {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (isOpen) dialog.current?.showModal();
    else dialog.current?.close();
  }, [isOpen]);

  return (
    <dialog
      ref={dialog}
      aria-label={label}
      onClose={onClose}
      // Only clicks on the backdrop land on the dialog element itself.
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="m-auto max-h-[90vh] max-w-[92vw] rounded-2xl border border-line bg-surface p-0 text-ink backdrop:bg-black/60"
    >
      <div className="relative p-6">
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute right-3 top-3 h-8 w-8 rounded-full text-xl leading-none text-muted hover:text-ink"
        >
          ×
        </button>
        <div className="mt-5">{children}</div>
      </div>
    </dialog>
  );
};

export default Modal;
