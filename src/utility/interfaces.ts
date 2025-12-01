// 1. INTERFACES
export interface Point {
  x: number;
  y: number;
}

export interface Destination {
  id: string;
  name: string;
  position: Point;
  videoUrl: string;
  display: string;
}

export interface RoadSegment {
  id: string;
  orientation: 'horizontal' | 'vertical';
  fixedCoordinate: number;
  start: number;
  end: number;
}

export type WalkingDirection = 'left' | 'right' | 'up' | 'down' | null;

export type MoveDirection = 'horizontal' | 'vertical' | null;
