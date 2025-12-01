import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import {
  DESTINATION_TOLERANCE,
  DESTINATIONS,
  STARTING_POINT,
} from '../utility/constants.ts';
import type {
  Destination,
  Point,
  WalkingDirection,
} from '../utility/interfaces';
import type { RootState } from './store.ts';

interface GameState {
  dimensions: { height: number; width: number };
  characterPosition: Point;
  isDialogOpen: boolean;
  visitedKeyDestinations: string[];
  showMascot: boolean;
  destinations: Destination[];
  walkingDirection: WalkingDirection;
  walkFrame: number;
  pressedKeys: string[];
}

const initialState: GameState = {
  characterPosition: STARTING_POINT,
  isDialogOpen: false,
  visitedKeyDestinations: [],
  showMascot: false,
  destinations: DESTINATIONS,
  walkingDirection: null,
  walkFrame: 0,
  pressedKeys: [],
  dimensions: { height: 0, width: 0 },
};

const gameSlice = createSlice({
  name: 'game',
  initialState,
  reducers: {
    setDimensions: (
      state,
      action: PayloadAction<{ height: number; width: number }>,
    ) => {
      state.dimensions = action.payload;
    },
    setCharacterPosition: (
      state,
      action: PayloadAction<{ x: number; y: number }>,
    ) => {
      state.characterPosition = action.payload;
    },
    setIsDialogOpen: (state, action: PayloadAction<boolean>) => {
      state.isDialogOpen = action.payload;
    },
    setVisitedKeyDestinations: (state, action: PayloadAction<string>) => {
      const index = state.visitedKeyDestinations.indexOf(action.payload);

      if (index === -1) {
        state.visitedKeyDestinations.push(action.payload);
      }
    },
    setShowMascot: (state, action: PayloadAction<boolean>) => {
      state.showMascot = action.payload;
    },
    setWalkingDirection: (state, action: PayloadAction<WalkingDirection>) => {
      state.walkingDirection = action.payload;
    },
    setWalkFrame: (state) => {
      state.walkFrame += 1;
    },
    addPressedKeys: (state, action: PayloadAction<string>) => {
      const index = state.pressedKeys.indexOf(action.payload);

      if (index === -1) {
        state.pressedKeys.push(action.payload);
      }
    },
    removePressedKeys: (state, action: PayloadAction<string>) => {
      state.pressedKeys = state.pressedKeys.filter(
        (key) => key !== action.payload,
      );
    },
  },
});

export const selectActiveDestination = (state: RootState) => {
  const pos = state.game.characterPosition;
  for (const dest of state.game.destinations) {
    const distance = Math.sqrt(
      (pos.x - dest.position.x) ** 2 + (pos.y - dest.position.y) ** 2,
    );
    if (distance < DESTINATION_TOLERANCE) {
      return dest;
    }
  }
  return null;
};

export const {
  removePressedKeys,
  addPressedKeys,
  setVisitedKeyDestinations,
  setIsDialogOpen,
  setCharacterPosition,
  setShowMascot,
  setWalkFrame,
  setWalkingDirection,
  setDimensions,
} = gameSlice.actions;

export default gameSlice.reducer;
