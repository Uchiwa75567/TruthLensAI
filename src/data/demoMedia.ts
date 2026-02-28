import type { MediaType } from '../types';

export interface DemoMediaItem {
  id: string;
  type: MediaType;
  label: string;
  url: string;
  source: string;
}

export const demoMedia: DemoMediaItem[] = [
  {
    id: 'img-1',
    type: 'image',
    label: 'Street interview still',
    url: 'https://images.unsplash.com/photo-1520975922284-8b456906c813?auto=format&fit=crop&w=1200&q=80',
    source: 'Unsplash',
  },
  {
    id: 'img-2',
    type: 'image',
    label: 'Conference portrait',
    url: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80',
    source: 'Unsplash',
  },
  {
    id: 'vid-1',
    type: 'video',
    label: 'Interview clip sample',
    url: 'https://videos.pexels.com/video-files/3195394/3195394-sd_640_360_25fps.mp4',
    source: 'Pexels',
  },
  {
    id: 'vid-2',
    type: 'video',
    label: 'Studio speech sample',
    url: 'https://videos.pexels.com/video-files/3121459/3121459-sd_640_360_24fps.mp4',
    source: 'Pexels',
  },
  {
    id: 'aud-1',
    type: 'audio',
    label: 'Voice memo sample',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    source: 'SoundHelix',
  },
];
