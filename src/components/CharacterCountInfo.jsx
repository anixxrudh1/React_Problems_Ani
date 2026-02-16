
export const CharacterCountInfo = ({ characterCount, remainingCharacters, isWarning }) => {
  return (
    <div className="counter-info">
      <p>Characters: {characterCount}</p>
      <p>Remaining: {remainingCharacters}</p>
      {isWarning && (
        <p className="warning-message">
           Only {remainingCharacters} characters left!
        </p>
      )}
    </div>
  );
};
