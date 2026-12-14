import { FileDown } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "./ui/dialog";
import { resumeFile } from "../data/profile";

function startResumeDownload() {
  const link = document.createElement("a");
  link.href = resumeFile.href;
  link.download = resumeFile.filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
}

export function ResumeDownload({ variant = "button" }: { variant?: "button" | "card" }) {
  const [open, setOpen] = useState(false);

  function downloadAndAsk() {
    startResumeDownload();
    setOpen(true);
  }

  return (
    <>
      {variant === "card" ? (
        <button
          type="button"
          onClick={downloadAndAsk}
          className="card block w-full cursor-pointer text-left hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-lg transition-transform"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <FileDown className="size-6 shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <div className="font-display font-bold text-lg">Resume</div>
                <div className="text-xs text-foreground/70 break-all">{resumeFile.filename}</div>
              </div>
            </div>
            <span className="font-display uppercase tracking-widest text-xs shrink-0">
              Download →
            </span>
          </div>
        </button>
      ) : (
        <button type="button" onClick={downloadAndAsk} className="btn-hero-primary cursor-pointer">
          Download resume
        </button>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="z-[80] max-w-sm gap-0 rounded-none border-2 border-border bg-surface p-6 text-foreground shadow-brutal sm:rounded-none">
          <DialogTitle className="font-display text-xl font-extrabold tracking-tight text-foreground">
            Did the resume download?
          </DialogTitle>
          <DialogDescription className="mt-2 text-sm leading-relaxed text-foreground/80">
            Check your downloads for {resumeFile.filename}.
          </DialogDescription>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <DialogClose className="btn-hero-primary cursor-pointer">Yes, I have it</DialogClose>
            <button
              type="button"
              onClick={startResumeDownload}
              className="btn-hero-tertiary cursor-pointer"
            >
              Download again
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
