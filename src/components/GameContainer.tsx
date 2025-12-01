import GameView from './GameView.tsx';

const GameContainer = () => {
  return (
    <div id="game-container" style={{ height: '75%', width: '75%' }}>
      <GameView />
    </div>
  );
};

export default GameContainer;
