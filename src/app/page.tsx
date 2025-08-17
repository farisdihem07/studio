'use client';

import { useState, useRef } from 'react';
import type { ChangeEvent } from 'react';
import { useToast } from "@/hooks/use-toast";
import { removeBackground } from '@/ai/flows/remove-background';
import type { AppState } from '@/lib/types';
import UploadView from '@/components/app/upload-view';
import LoadingView from '@/components/app/loading-view';
import ResultsView from '@/components/app/results-view';

export default function Home() {
  const [appState, setAppState] = useState<AppState>('initial');
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [processedImage, setProcessedImage] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileSelect = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!['image/jpeg', 'image/png'].includes(file.type)) {
      toast({
        title: 'Invalid File Type',
        description: 'Please upload a JPG or PNG image.',
        variant: 'destructive',
      });
      return;
    }

    const reader = new FileReader();
    reader.onload = async (e) => {
      const imageDataUrl = e.target?.result as string;
      setOriginalImage(imageDataUrl);
      setAppState('loading');

      try {
        const result = await removeBackground({ photoDataUri: imageDataUrl });
        setProcessedImage(result.removedBackgroundDataUri);
        setAppState('results');
      } catch (err) {
        console.error(err);
        toast({
          title: 'Processing Error',
          description: 'Could not remove background. Please try another image.',
          variant: 'destructive',
        });
        setAppState('initial');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleReset = () => {
    setAppState('initial');
    setOriginalImage(null);
    setProcessedImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="py-6 px-4">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-foreground font-headline">
          AI Background Remover
        </h1>
      </header>

      <main className="flex-grow flex flex-col items-center justify-center p-4">
        {appState === 'initial' && <UploadView onUploadClick={handleUploadClick} />}
        {appState === 'loading' && <LoadingView />}
        {appState === 'results' && originalImage && processedImage && (
          <ResultsView
            originalImage={originalImage}
            processedImage={processedImage}
            onReset={handleReset}
          />
        )}
      </main>

      <footer className="py-6 px-4 text-center">
        <p className="text-muted-foreground">
          Remove backgrounds instantly with AI
        </p>
      </footer>
      
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileSelect}
        accept="image/png, image/jpeg"
        className="hidden"
      />
    </div>
  );
}
