"use client";

import { useState } from "react";
import { EnquiryForm } from "@/components/enquiry-form";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { site } from "@/lib/content";

export function EnquiryDialog({
  open,
  onOpenChange,
  defaultInterest,
  description,
  onSubmitted,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultInterest?: string;
  description?: string;
  onSubmitted?: () => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[calc(100dvh-7.5rem)] overflow-y-auto bg-white sm:max-w-xl md:max-h-[min(92dvh,46rem)]">
        <DialogHeader className="pr-8 text-left">
          <DialogTitle className="font-heading text-2xl text-ink">Enquire now</DialogTitle>
          <DialogDescription>
            {description ?? `Share how we can reach you. This note is emailed to ${site.workEmail}.`}
          </DialogDescription>
        </DialogHeader>
        <EnquiryForm
          embedded
          watchRedirect={false}
          defaultInterest={defaultInterest}
          onSubmitted={onSubmitted}
        />
      </DialogContent>
    </Dialog>
  );
}

export function MobileEnquireButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className="flex h-11 flex-1 items-center justify-center rounded-full bg-primary text-sm font-medium text-primary-foreground"
        onClick={() => setOpen(true)}
      >
        Enquire
      </button>
      <EnquiryDialog open={open} onOpenChange={setOpen} />
    </>
  );
}
