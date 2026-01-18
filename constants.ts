import { StatItem, TrainingDay, SocialPost } from './types';

export const STATS: StatItem[] = [
  { id: 1, label: 'DEADLIFT PR', value: 585, suffix: 'LBS', icon: 'dumbbell' },
  { id: 2, label: 'RESTING HR', value: 42, suffix: 'BPM', icon: 'heart' },
  { id: 3, label: 'STREAK', value: 3042, suffix: 'DAYS', icon: 'clock' },
  { id: 4, label: 'BODY FAT', value: 8, suffix: '%', icon: 'trophy' },
];

export const TRAINING_DAYS: TrainingDay[] = [
  {
    id: 1,
    title: 'STRENGTH DAY',
    subtitle: 'MOVE IMMOVABLE OBJECTS',
    description: '1-3 REPS. MAX EFFORT. IF YOU CAN WALK AFTER, YOU FAILED.',
    icon: 'Weight',
  },
  {
    id: 2,
    title: 'VOLUME DAY',
    subtitle: 'EMBRACE THE BURN',
    description: '10x10. GERMAN VOLUME TRAINING. TEAR IT DOWN TO BUILD IT UP.',
    icon: 'Repeat',
  },
  {
    id: 3,
    title: 'PAYDAY',
    subtitle: 'EARN YOUR MEAL',
    description: 'CONDITIONING. SPRINTS. SLED PUSHES. VOMIT IS OPTIONAL BUT LIKELY.',
    icon: 'DollarSign',
  },
];

export const SOCIAL_POSTS: SocialPost[] = [
  { id: 1, user: '@gymrat_official', likes: 12500, comments: 402, image: 'https://picsum.photos/seed/gym1/400/500' },
  { id: 2, user: '@gymrat_official', likes: 8900, comments: 156, image: 'https://picsum.photos/seed/gym2/400/500' },
  { id: 3, user: '@gymrat_official', likes: 24000, comments: 890, image: 'https://picsum.photos/seed/gym3/400/500' },
  { id: 4, user: '@gymrat_official', likes: 5600, comments: 45, image: 'https://picsum.photos/seed/gym4/400/500' },
];
