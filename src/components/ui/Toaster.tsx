import { AnimatePresence, motion } from 'framer-motion';
import { Check, Info, X } from 'lucide-react';
import { create } from 'zustand';

type ToastType = 'success' | 'info' | 'error';
interface Toast {
  id: number;
  message: string;
  type: ToastType;
}
interface ToastStore {
  toasts: Toast[];
  push: (msg: string, type?: ToastType) => void;
  dismiss: (id: number) => void;
}

const useToastStore = create<ToastStore>((set) => ({
  toasts: [],
  push: (message, type = 'info') => {
    const id = Date.now() + Math.random();
    set((s) => ({ toasts: [...s.toasts, { id, message, type }] }));
    setTimeout(() => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })), 2400);
  },
  dismiss: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
}));

// toast-Helfer bewusst neben der Toaster-Komponente — eine separate Datei
// wäre Overhead. Fast-Refresh ist hier nicht relevant.
// eslint-disable-next-line react-refresh/only-export-components
export function toast(message: string, type?: ToastType) {
  useToastStore.getState().push(message, type);
}

export function Toaster() {
  const toasts = useToastStore((s) => s.toasts);
  const dismiss = useToastStore((s) => s.dismiss);
  return (
    <div className="fixed top-20 right-4 z-[200] flex flex-col gap-2 pointer-events-none">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, x: 30, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 30, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 380, damping: 28 }}
            className="pointer-events-auto bg-elev border border-app rounded-2xl px-4 py-3 shadow-xl flex items-center gap-3 min-w-[260px]"
          >
            <span
              className={
                t.type === 'success'
                  ? 'text-emerald-500'
                  : t.type === 'error'
                    ? 'text-rose-500'
                    : 'text-violet-400'
              }
            >
              {t.type === 'success' ? (
                <Check size={18} />
              ) : t.type === 'error' ? (
                <X size={18} />
              ) : (
                <Info size={18} />
              )}
            </span>
            <span className="text-sm font-medium text-app">{t.message}</span>
            <button onClick={() => dismiss(t.id)} className="ml-auto text-muted hover:text-app">
              <X size={14} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
