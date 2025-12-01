import type { Destination, Point, RoadSegment } from './interfaces.ts';

// Define all unique coordinates as constants for readability and maintanence.
export const START_X = 0.45;
const LEFT_X = 0.19;
const RIGHT_X = 0.85;
export const PALM_TREE_X = LEFT_X;
export const RED_DOOR_X = LEFT_X; // Aligned with Palm Tree for a straight vertical path
export const VOLCANO_X = RIGHT_X;
export const CASTLE_X = RIGHT_X;

const BOTTOM_Y = 0.6;
const TOP_Y = 0.2;
export const RED_DOOR_Y = TOP_Y;
export const VOLCANO_Y = TOP_Y;
export const PALM_TREE_Y = BOTTOM_Y;
const START_Y = BOTTOM_Y;
export const CASTLE_Y = 0.7;

// 2. GAME DATA CONSTANTS
export const STARTING_POINT: Point = { x: START_X, y: START_Y };

export const DESTINATIONS: Destination[] = [
  {
    id: 'd1',
    name: 'Palm Tree',
    position: { x: PALM_TREE_X, y: PALM_TREE_Y },
    videoUrl: 'https://www.youtube.com/embed/FteCOhQb4Ow',
    display: "What's new in Angular AI",
  },
  {
    id: 'd2',
    name: 'Red Door',
    position: { x: RED_DOOR_X, y: RED_DOOR_Y },
    videoUrl: 'https://www.youtube.com/embed/Cegc5JtWbrI',
    display: 'Meet Angular Aria',
  },
  {
    id: 'd3',
    name: 'Volcano',
    position: { x: VOLCANO_X, y: VOLCANO_Y },
    videoUrl: 'https://www.youtube.com/embed/7v8mIW9_NXw',
    display: 'Introducing Signal Forms',
  },
  {
    id: 'd4',
    name: 'Castle',
    position: { x: CASTLE_X, y: CASTLE_Y },
    videoUrl: 'https://www.youtube.com/embed/wiWUpCsJ9Os',
    display: "Say hello to Angular's new Mascot!",
  },
];

export const ALL_ROAD_SEGMENTS: RoadSegment[] = [
  // Road 1 (Dest 1 <-> Start)
  {
    id: 'r1',
    orientation: 'horizontal',
    fixedCoordinate: PALM_TREE_Y,
    start: PALM_TREE_X,
    end: START_X,
  },
  // Road 2 (Palm Tree <-> Red Door)
  {
    id: 'r2',
    orientation: 'vertical',
    fixedCoordinate: PALM_TREE_X,
    start: RED_DOOR_Y,
    end: PALM_TREE_Y,
  },
  // Road 3 (Dest 2 <-> Dest 3)
  {
    id: 'r3',
    orientation: 'horizontal',
    fixedCoordinate: RED_DOOR_Y,
    start: RED_DOOR_X,
    end: VOLCANO_X,
  },
  // Road 4 (Dest 3 <-> Dest 4)
  {
    id: 'r4',
    orientation: 'vertical',
    fixedCoordinate: VOLCANO_X,
    start: VOLCANO_Y,
    end: CASTLE_Y,
  },
];

// 3. GAME MECHANICS CONSTANTS
export const MOVE_STEP = 0.0025;
export const ANIMATION_SPEED = 20; // Higher is slower. Update image every 10 frames.
// How far off a road's axis the character can be
export const MOVE_TOLERANCE = 0.002;
// How close to a destination to "arrive" (must be very small)
export const DESTINATION_TOLERANCE = 0.005;
