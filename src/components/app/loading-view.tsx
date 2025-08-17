"use client";

import { Loader2 } from 'lucide-react';

export default function LoadingView() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 text-center p-8">
      <Loader2 className="h-16 w-16 animate-spin text-primary" />
      <p className="text-xl font-semibold text-foreground font-headline">
        Removing background...
      </p>
      <p className="text-muted-foreground max-w-sm">Please wait a moment, our AI is working its magic on your image.</p>
    </div>
  );
}
