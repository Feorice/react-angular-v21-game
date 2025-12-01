type Direction = 'ArrowUp' | 'ArrowRight' | 'ArrowDown' | 'ArrowLeft';
type ButtonPressHandler = (direction: Direction) => void;
interface DirectionalPadProps {
  buttonPress: ButtonPressHandler;
  buttonRelease: ButtonPressHandler;
}

const DirectionalPad = ({
  buttonPress,
  buttonRelease,
}: DirectionalPadProps) => {
  return (
    <div className="d-pad">
      <button
        type="button"
        className="d-pad-button up"
        onMouseDown={() => buttonPress('ArrowUp')}
        onMouseUp={() => buttonRelease('ArrowUp')}
        onMouseLeave={() => buttonRelease('ArrowUp')}
        onTouchStart={() => buttonPress('ArrowUp')}
        onTouchEnd={() => buttonRelease('ArrowUp')}
      >
        &#x25B2;
      </button>

      <button
        type="button"
        className="d-pad-button left"
        onMouseDown={() => buttonPress('ArrowLeft')}
        onMouseUp={() => buttonRelease('ArrowLeft')}
        onMouseLeave={() => buttonRelease('ArrowLeft')}
        onTouchStart={() => buttonPress('ArrowLeft')}
        onTouchEnd={() => buttonRelease('ArrowLeft')}
      >
        &#x25C0;
      </button>

      <button
        type="button"
        className="d-pad-button right"
        onMouseDown={() => buttonPress('ArrowRight')}
        onMouseUp={() => buttonRelease('ArrowRight')}
        onMouseLeave={() => buttonRelease('ArrowRight')}
        onTouchStart={() => buttonPress('ArrowRight')}
        onTouchEnd={() => buttonRelease('ArrowRight')}
      >
        &#x25B6;
      </button>

      <button
        type="button"
        className="d-pad-button down"
        onMouseDown={() => buttonPress('ArrowDown')}
        onMouseUp={() => buttonRelease('ArrowDown')}
        onMouseLeave={() => buttonRelease('ArrowDown')}
        onTouchStart={() => buttonPress('ArrowDown')}
        onTouchEnd={() => buttonRelease('ArrowDown')}
      >
        &#x25BC;
      </button>
    </div>
  );
};

export default DirectionalPad;
