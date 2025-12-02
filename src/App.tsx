import { Activity } from 'react';
import { useDebouncedCallback } from 'use-debounce';
import type { MoveDirection, Point, RoadSegment } from './lib/interfaces.ts';
import './App.css';

// Images
import castleSign from './assets/images/v21-event/castle-sign.png';
import congratsSign from './assets/images/v21-event/congrats-sign.png';
import enterSign from './assets/images/v21-event/enter-sign.png';
import entryDeniedSign from './assets/images/v21-event/entry-denied-sign.png';
import STAND from './assets/images/v21-event/mascot.png';
import WALK_DOWN_1 from './assets/images/v21-event/mascot-down-1.png';
import WALK_DOWN_2 from './assets/images/v21-event/mascot-down-2.png';
import WALK_LEFT_1 from './assets/images/v21-event/mascot-left-1.png';
import WALK_LEFT_2 from './assets/images/v21-event/mascot-left-2.png';
import WALK_RIGHT_1 from './assets/images/v21-event/mascot-right-1.png';
import WALK_RIGHT_2 from './assets/images/v21-event/mascot-right-2.png';
import WALK_UP_1 from './assets/images/v21-event/mascot-up-1.png';
import WALK_UP_2 from './assets/images/v21-event/mascot-up-2.png';
import welcomeSign from './assets/images/v21-event/welcome-sign.png';
import worldMap from './assets/images/v21-event/world-map.png';
import Character from './components/Character.tsx';
import DestinationHotspot from './components/DestinationHotspot.tsx';
import DialogModal from './components/DialogModal.tsx';
import DirectionalPad from './components/DirectionalPad.tsx';
import KeysContainer from './components/KeysContainer.tsx';
import {
  ALL_ROAD_SEGMENTS,
  ANIMATION_SPEED,
  DESTINATIONS,
  MOVE_STEP,
  MOVE_TOLERANCE,
} from './lib/constants.ts';
import {
  addPressedKeys,
  removePressedKeys,
  selectActiveDestination,
  selectCharacterPosition,
  selectDimensions,
  selectIsDialogOpen,
  selectPressedKeys,
  selectShowMascot,
  selectVisitedKeyDestinations,
  selectWalkFrame,
  selectWalkingDirection,
  setCharacterPosition,
  setDimensions,
  setIsDialogOpen,
  setShowMascot,
  setVisitedKeyDestinations,
  setWalkFrame,
  setWalkingDirection,
} from './store/gameSlice.ts';
import { useAppDispatch, useAppSelector } from './store/hooks.ts';

const App = () => {
  const dispatch = useAppDispatch();
  const dimensions = useAppSelector(selectDimensions);
  const characterPosition = useAppSelector(selectCharacterPosition);
  const isDialogOpen = useAppSelector(selectIsDialogOpen);
  const visitedKeyDestinations = useAppSelector(selectVisitedKeyDestinations);
  const showMascot = useAppSelector(selectShowMascot);
  const walkingDirection = useAppSelector(selectWalkingDirection);
  const walkFrame = useAppSelector(selectWalkFrame);
  const pressedKeys = useAppSelector(selectPressedKeys);
  const activeDestination = useAppSelector(selectActiveDestination);

  const debouncedSetDimensions = useDebouncedCallback(({ height, width }) => {
    dispatch(setDimensions({ height, width }));
  }, 500);

  // We need the game containers dimensions to position the character and any other game elements properly.
  window.addEventListener('load', () => {
    const elem = document.getElementById('game-container');

    if (elem) {
      dispatch(
        setDimensions({
          height: elem.offsetHeight,
          width: elem.offsetWidth,
        }),
      );
    }
  });

  // Update stored game container dimensions on window resize.
  window.addEventListener('resize', () => {
    const elem = document.getElementById('game-container');

    if (elem) {
      debouncedSetDimensions({
        height: elem.offsetHeight,
        width: elem.offsetWidth,
      });
    }
  });

  const keysToShow = () => Array.from(visitedKeyDestinations);
  const allKeysCollected = () => keysToShow().length === 3;

  // This isn't really safe atm. Need to sanitize or something.
  const safeVideoUrl = activeDestination?.videoUrl || undefined;

  const characterImageUrl = () => {
    if (activeDestination) {
      return STAND;
    }

    const direction = walkingDirection;
    const animationFrame = Math.floor(walkFrame / ANIMATION_SPEED) % 2;

    switch (direction) {
      case 'left':
        return animationFrame === 0 ? WALK_LEFT_1 : WALK_LEFT_2;
      case 'right':
        return animationFrame === 0 ? WALK_RIGHT_1 : WALK_RIGHT_2;
      case 'up':
        return animationFrame === 0 ? WALK_UP_1 : WALK_UP_2;
      case 'down':
        return animationFrame === 0 ? WALK_DOWN_1 : WALK_DOWN_2;
      default:
        return STAND;
    }
  };

  const infoSignImageUrl = () => {
    const activeDest = activeDestination;
    if (allKeysCollected() && showMascot) {
      return congratsSign;
    } else if (!activeDest) {
      return welcomeSign;
    } else if (activeDest.name === 'Castle') {
      return allKeysCollected() ? castleSign : entryDeniedSign;
    } else {
      return enterSign;
    }
  };

  const isMoveAllowed = (
    currentPos: Point,
    newPos: Point,
    direction: 'horizontal' | 'vertical',
  ): boolean => {
    // Find the road the character is currently on by checking the axis perpendicular to movement.
    let currentRoad: RoadSegment | null = null;
    let minDistance = Infinity;

    for (const road of ALL_ROAD_SEGMENTS) {
      if (direction === 'horizontal' && road.orientation === 'horizontal') {
        const distance = Math.abs(currentPos.y - road.fixedCoordinate);
        if (distance < minDistance) {
          minDistance = distance;
          currentRoad = road;
        }
      } else if (direction === 'vertical' && road.orientation === 'vertical') {
        const distance = Math.abs(currentPos.x - road.fixedCoordinate);
        if (distance < minDistance) {
          minDistance = distance;
          currentRoad = road;
        }
      }
    }

    // If no road is close enough, movement is not allowed.
    if (!currentRoad || minDistance > MOVE_TOLERANCE) {
      return false;
    }

    // Check if the new position is within the bounds of the identified road.
    if (currentRoad.orientation === 'horizontal') {
      return (
        newPos.x >=
          Math.min(currentRoad.start, currentRoad.end) - MOVE_TOLERANCE &&
        newPos.x <=
          Math.max(currentRoad.start, currentRoad.end) + MOVE_TOLERANCE
      );
    } else {
      // Vertical
      return (
        newPos.y >=
          Math.min(currentRoad.start, currentRoad.end) - MOVE_TOLERANCE &&
        newPos.y <=
          Math.max(currentRoad.start, currentRoad.end) + MOVE_TOLERANCE
      );
    }
  };

  const gameLoop = () => {
    const keys = new Set(pressedKeys);

    if (!isDialogOpen) {
      const currentPos = characterPosition;
      const newPos = { ...currentPos };
      let moveDirection: MoveDirection = null;

      if (keys.has('ArrowUp')) {
        newPos.y -= MOVE_STEP;
        moveDirection = 'vertical';
        dispatch(setWalkingDirection('up'));
      } else if (keys.has('ArrowDown')) {
        newPos.y += MOVE_STEP;
        moveDirection = 'vertical';
        dispatch(setWalkingDirection('down'));
      } else if (keys.has('ArrowLeft')) {
        newPos.x -= MOVE_STEP;
        moveDirection = 'horizontal';
        dispatch(setWalkingDirection('left'));
      } else if (keys.has('ArrowRight')) {
        newPos.x += MOVE_STEP;
        moveDirection = 'horizontal';
        dispatch(setWalkingDirection('right'));
      } else if (!keys.size && walkingDirection) {
        dispatch(setWalkingDirection(null));
      }

      if (moveDirection && isMoveAllowed(currentPos, newPos, moveDirection)) {
        dispatch(setCharacterPosition(newPos));
        dispatch(setWalkFrame());
      }
    }

    // eslint-disable-next-line react-hooks/immutability
    requestAnimationFrame(debouncedLoop);
  };

  const debouncedLoop = useDebouncedCallback(gameLoop, 1);

  requestAnimationFrame(debouncedLoop);

  // 5. COMPUTED SIGNALS (DERIVED STATE)
  const characterXPercent = () => characterPosition.x * (dimensions.width || 0);
  const characterYPercent = () =>
    characterPosition.y * (dimensions.height || 0);

  // 6. EVENT HANDLERS & METHODS
  const handleKeydown = (event: KeyboardEvent) => {
    if (isDialogOpen && event.key !== 'Escape') {
      return;
    }
    const pressedKeysSet = new Set(pressedKeys);
    preventArrowDefault(event);
    if (pressedKeysSet.has(event.key)) {
      return;
    }
    dispatch(addPressedKeys(event.key));

    if (
      event.key === 'Enter' &&
      activeDestination &&
      (activeDestination?.id !== 'd4' || allKeysCollected())
    ) {
      dispatch(setIsDialogOpen(true));
    }
    if (event.key === 'Escape' && isDialogOpen) {
      closeDialog();
    }
  };

  const handleKeyup = (event: KeyboardEvent) => {
    preventArrowDefault(event);
    dispatch(removePressedKeys(event.key));
  };

  const preventArrowDefault = (event: KeyboardEvent) => {
    const arrowKeys = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'];
    if (arrowKeys.includes(event.key)) {
      event.preventDefault();
    }
  };

  const handleButtonPress = (key: string) => void dispatch(addPressedKeys(key));

  const handleButtonRelease = (key: string) =>
    void dispatch(removePressedKeys(key));

  const closeDialog = (): void => {
    const activeDest = activeDestination;
    if (activeDest && ['d1', 'd2', 'd3'].includes(activeDest.id)) {
      dispatch(setVisitedKeyDestinations(activeDest.id));
    }

    if (activeDest?.id === 'd4' && allKeysCollected()) {
      dispatch(setShowMascot(true));
    }

    dispatch(setIsDialogOpen(false));
  };

  const debounceKeydown = useDebouncedCallback((e) => handleKeydown(e), 1);
  const debounceKeyup = useDebouncedCallback((e) => handleKeyup(e), 1);
  window.addEventListener('keydown', (e) => debounceKeydown(e));
  window.addEventListener('keyup', (e) => debounceKeyup(e));

  return (
    <div
      className="game-container"
      style={{
        backgroundImage: `url(${worldMap})`,
      }}
    >
      <KeysContainer keysToShow={keysToShow()} showMascot={showMascot} />

      <Character
        show={!isDialogOpen}
        characterXPercent={characterXPercent()}
        characterYPercent={characterYPercent()}
        characterImage={characterImageUrl()}
      />

      <DestinationHotspot
        activeDestinationId={activeDestination?.id}
        destinations={DESTINATIONS}
        dimensions={dimensions}
        show={!isDialogOpen}
      />

      <DirectionalPad
        buttonPress={handleButtonPress}
        buttonRelease={handleButtonRelease}
      />

      <Activity mode={!isDialogOpen ? 'visible' : 'hidden'}>
        <img src={infoSignImageUrl()} alt="Info Sign" className="info-sign" />
      </Activity>

      <DialogModal
        isOpen={isDialogOpen}
        closeDialog={closeDialog}
        title={activeDestination?.display}
        videoUrl={safeVideoUrl}
      />

      <Activity
        mode={
          activeDestination &&
          (activeDestination?.id !== 'd4' || allKeysCollected())
            ? 'visible'
            : 'hidden'
        }
      >
        <button
          type="button"
          className="explore-button"
          onClick={() => dispatch(setIsDialogOpen(true))}
        >
          Enter
        </button>
      </Activity>
    </div>
  );
};

export default App;
