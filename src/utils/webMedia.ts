import type { MediaType } from '../types';

const extByType: Record<MediaType, string> = {
  video: 'mp4',
  image: 'jpg',
  audio: 'mp3',
};

export const urlToFile = async (url: string, type: MediaType, fileNameBase: string) => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Impossible de charger ce media web');
  }

  const blob = await response.blob();
  const ext = extByType[type];
  return new File([blob], `${fileNameBase}.${ext}`, { type: blob.type || `${type}/${ext}` });
};
