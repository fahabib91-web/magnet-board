
export interface Category {
  id: string;
  name: string;
  color: string; // Tailwind color class or hex
}

export interface Stage {
  id: number;
  name: string;
  radius: number;
}

export interface Position {
  x: number;
  y: number;
}

export type BadgeSize = 'sm' | 'md' | 'lg';

export interface Badge {
  id: string;
  name: string;
  description?: string;
  joiningDate?: string;
  exitDate?: string;
  imageUrl?: string;
  size: BadgeSize;
  categoryId: string;
  stageId: number | null; // null if in library
  position: Position | null; // relative to board center
}
