export interface StatItem {
  id: number;
  label: string;
  value: number;
  suffix: string;
  icon: 'dumbbell' | 'heart' | 'trophy' | 'clock';
}

export interface TrainingDay {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
}

export interface SocialPost {
  id: number;
  user: string;
  likes: number;
  comments: number;
  image: string;
}
