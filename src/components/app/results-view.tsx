"use client";

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Download, RefreshCw } from 'lucide-react';

type ResultsViewProps = {
  originalImage: string;
  processedImage: string;
  onReset: () => void;
};

export default function ResultsView({ originalImage, processedImage, onReset }: ResultsViewProps) {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = processedImage;
    link.download = 'background-removed.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  return (
    <div className="w-full max-w-5xl mx-auto animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-center font-headline">Original Image</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="aspect-square w-full relative rounded-md overflow-hidden">
                <Image src={originalImage} alt="Original image uploaded by user" fill style={{ objectFit: 'contain' }} sizes="(max-width: 768px) 90vw, 40vw" />
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-center font-headline">Background Removed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="aspect-square w-full relative rounded-md overflow-hidden checkerboard">
                <Image src={processedImage} alt="Image with background removed by AI" fill style={{ objectFit: 'contain' }} sizes="(max-width: 768px) 90vw, 40vw" />
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <Button onClick={handleDownload} size="lg">
          <Download className="mr-2 h-5 w-5" />
          Download PNG
        </Button>
        <Button onClick={onReset} variant="secondary" size="lg">
          <RefreshCw className="mr-2 h-5 w-5" />
          Upload Another
        </Button>
      </div>
    </div>
  );
}
