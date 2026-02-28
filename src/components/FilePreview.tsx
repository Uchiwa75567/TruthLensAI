import { Film, FileAudio, FileImage } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { MediaType } from '../types';
import { Card } from './ui/Card';

interface FilePreviewProps {
  file: File;
  fileType: MediaType;
}

const iconMap = {
  video: Film,
  image: FileImage,
  audio: FileAudio,
};

export const FilePreview = ({ file, fileType }: FilePreviewProps) => {
  const Icon = iconMap[fileType];
  const [objectUrl, setObjectUrl] = useState('');

  useEffect(() => {
    const url = URL.createObjectURL(file);
    setObjectUrl(url);

    return () => URL.revokeObjectURL(url);
  }, [file]);

  return (
    <Card className="space-y-3">
      <div className="flex items-center gap-3">
        <div className="rounded-lg bg-electric-blue/20 p-2">
          <Icon className="text-electric-blue" size={20} />
        </div>
        <div>
          <p className="text-sm font-medium text-white">{file.name}</p>
          <p className="text-xs text-slate-400">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-white/10 bg-slate-950/70">
        {fileType === 'image' && <img src={objectUrl} alt={file.name} className="h-56 w-full object-cover" />}
        {fileType === 'video' && (
          <video src={objectUrl} controls className="h-56 w-full object-cover">
            <track kind="captions" />
          </video>
        )}
        {fileType === 'audio' && (
          <div className="p-4">
            <audio src={objectUrl} controls className="w-full" />
          </div>
        )}
      </div>
    </Card>
  );
};
