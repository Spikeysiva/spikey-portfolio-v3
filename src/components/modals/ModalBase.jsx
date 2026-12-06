import { useEffect } from 'react';

export default function ModalBase({ open, onClose, children, maxWidth = 640 }) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const esc = e => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', esc);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', esc); };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="modal-box" style={{ maxWidth }}>
        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="sticky top-4 float-right mr-4 flex items-center justify-center rounded-full font-bold text-[1.1rem] z-10"
          style={{
            width: 36, height: 36,
            background: 'rgba(214,232,20,.15)',
            color: '#D6E814',
            border: '1px solid rgba(214,232,20,.3)',
            cursor: 'pointer',
          }}
        >✕</button>
        <div className="p-8 clear-both">{children}</div>
      </div>
    </div>
  );
}
