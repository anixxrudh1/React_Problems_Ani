/**
 * @param {Number} characterCount - Total characters typed
 * @param {Number} remainingCharacters - Remaining characters allowed
 * @param {Boolean} isWarning - Whether warning should be shown
 */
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
