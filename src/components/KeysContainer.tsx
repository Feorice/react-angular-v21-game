import { Activity } from 'react';
import keyImage from '../assets/images/v21-event/key.png';
import mascotImage from '../assets/images/v21-event/mascot.png';

interface KeysContainerProps {
  keysToShow: string[];
  showMascot: boolean;
}

const KeysContainer = ({ keysToShow, showMascot }: KeysContainerProps) => {
  return (
    <div className="keys-container">
      {keysToShow.map((key) => (
        <img
          key={key}
          alt="key"
          src={keyImage}
          className="key-icon"
          // animate.enter="key-enter-animation"
        />
      ))}
      <Activity mode={showMascot ? 'visible' : 'hidden'}>
        <img
          alt="mascot"
          src={mascotImage}
          className="mascot-icon"
          // animate.enter="key-enter-animation"
        />
      </Activity>
    </div>
  );
};

export default KeysContainer;
