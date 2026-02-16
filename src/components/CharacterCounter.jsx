import { useCharacterCounter } from '../hooks/useCharacterCounter';
import { CharacterCountInfo } from './CharacterCountInfo';
import '../styles/CharacterCounter.css';

export const CharacterCounter = () => {
  const { text, setText, characterCount, remainingCharacters, isWarning } = 
    useCharacterCounter(50);

  return (
    <div className="counter-container">
      <h1>Live Character Counter</h1>
      
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type your message here..."
        className="text-input"
        rows="6"
      />

      <CharacterCountInfo 
        characterCount={characterCount}
        remainingCharacters={remainingCharacters}
        isWarning={isWarning}
      />
    </div>
  );
};
