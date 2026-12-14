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

export function ResumeDownload() {
  const [open, setOpen] = useState(false);

  function confirmDownload() {
    startResumeDownload();
    setOpen(false);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="nav-segmented-item cursor-pointer border-y-0 border-l-0 bg-transparent"
      >
        Resume
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="z-[80] max-w-sm gap-0 rounded-none border-2 border-border bg-surface p-6 text-foreground shadow-brutal sm:rounded-none">
          <DialogTitle className="font-display text-xl font-extrabold tracking-tight text-foreground">
            Download the resume?
          </DialogTitle>
          <DialogDescription className="mt-2 text-sm leading-relaxed text-foreground/80">
            {resumeFile.filename}
          </DialogDescription>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={confirmDownload}
              className="btn-hero-primary cursor-pointer"
            >
              Download
            </button>
            <DialogClose className="btn-hero-tertiary cursor-pointer">Not now</DialogClose>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
