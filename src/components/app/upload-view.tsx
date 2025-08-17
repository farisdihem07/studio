"use client";

import { Button } from '@/components/ui/button';
import { UploadCloud } from 'lucide-react';

type UploadViewProps = {
  onUploadClick: () => void;
};

export default function UploadView({ onUploadClick }: UploadViewProps) {
  return (
    <div className="flex flex-col items-center justify-center text-center w-full max-w-md mx-auto">
      <div className="relative">
         <div className="absolute -inset-4 bg-gradient-to-br from-primary via-accent to-secondary opacity-20 blur-3xl rounded-full"></div>
         <Button
            onClick={onUploadClick}
            className="relative h-64 w-64 rounded-full shadow-lg transition-transform duration-300 ease-in-out hover:scale-105 flex flex-col gap-4 p-8"
            aria-label="Upload an image"
         >
            <UploadCloud size={64} className="text-primary-foreground" />
            <span className="text-xl font-bold text-primary-foreground font-headline">Upload Image</span>
         </Button>
      </div>
    </div>
  );
}
