import { Activity } from 'react';

interface CharacterProps {
  show: boolean;
  characterXPercent: number;
  characterYPercent: number;
  characterImage: string;
}

const Character = ({
  show,
  characterXPercent,
  characterYPercent,
  characterImage,
}: CharacterProps) => (
  <Activity mode={show ? 'visible' : 'hidden'}>
    <div
      className="character"
      style={{
        left: characterXPercent,
        top: characterYPercent,
        backgroundImage: `url(${characterImage})`,
      }}
    ></div>
  </Activity>
);

export default Character;
