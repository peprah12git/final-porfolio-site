import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Download, FileText, X } from "lucide-react";

interface DocModalProps {
  open: boolean;
  onClose: () => void;
  url: string;
  title: string;
  subtitle: string;
  allowDownload?: boolean;
}

const DocModal = ({ open, onClose, url, title, subtitle, allowDownload = true }: DocModalProps) => {
  const isImage = /\.(png|jpe?g|webp|gif)$/i.test(url);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-3 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${title} preview`}
            initial={{ y: 16, scale: 0.98 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: 16, scale: 0.98 }}
            onClick={(e) => e.stopPropagation()}
            className={`flex max-h-[90vh] w-full flex-col overflow-hidden rounded-3xl border border-line bg-paper shadow-2xl ${
              isImage ? "max-w-2xl" : "h-full max-w-4xl"
            }`}
          >
            <div className="flex items-center justify-between gap-3 px-5 py-4 sm:px-8">
              <div className="flex min-w-0 items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-ink/5 text-muted">
                  <FileText className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <h2 className="text-xl font-semibold leading-tight">{title}</h2>
                  <p className="truncate text-sm text-muted">{subtitle}</p>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-sm font-medium transition hover:border-ink"
                >
                  Open <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                {allowDownload && (
                  <a
                    href={url}
                    download
                    className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-medium text-paper transition hover:bg-accent hover:text-white"
                  >
                    <Download className="h-4 w-4" /> Download
                  </a>
                )}
                <button
                  onClick={onClose}
                  aria-label="Close preview"
                  className="rounded-full p-2 text-muted transition hover:bg-ink/5 hover:text-ink"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
            <div className="flex min-h-0 flex-1 justify-center border-t border-line bg-ink/[0.03] p-3 sm:p-5">
              {isImage ? (
                <img
                  src={url}
                  alt={title}
                  className="max-h-full max-w-full rounded-xl border border-line bg-white object-contain"
                />
              ) : (
                <iframe
                  title={`${title} preview`}
                  src={`${url}#view=FitH&toolbar=0`}
                  className="h-full w-full rounded-xl border border-line bg-white"
                />
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default DocModal;
