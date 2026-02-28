import { UploadCloud } from 'lucide-react';
import { useRef } from 'react';
import { cn } from '../utils/cn';

interface FileDropZoneProps {
  onFile: (file: File) => void;
}

export const FileDropZone = ({ onFile }: FileDropZoneProps) => {
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0];
    if (file) onFile(file);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => inputRef.current?.click()}
      onDragOver={(event) => event.preventDefault()}
      onDrop={handleDrop}
      className={cn(
        'group cursor-pointer rounded-2xl border border-dashed border-electric-blue/40 bg-white/5 p-8 text-center transition-all hover:border-electric-blue hover:bg-electric-blue/10',
      )}
    >
      <input
        ref={inputRef}
        type="file"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) onFile(file);
        }}
      />
      <UploadCloud className="mx-auto mb-4 text-electric-blue transition-transform duration-300 group-hover:scale-110" size={34} />
      <p className="text-base font-medium text-white">Drop media here or click to upload</p>
      <p className="mt-2 text-sm text-slate-400">Supported: video, image, audio</p>
    </div>
  );
};
