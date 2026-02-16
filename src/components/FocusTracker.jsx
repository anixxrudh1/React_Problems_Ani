import { useFocusTracker } from '../hooks/useFocusTracker';
import { MessageHistory } from './MessageHistory';
import '../styles/FocusTracker.css';


export const FocusTracker = () => {
  const {
    message,
    messages,
    focusCount,
    inputRef,
    historyRef,
    handleInputChange,
    handleSubmit,
    handleFocus,
    handleFocusButton,
  } = useFocusTracker();

  return (
    <div className="tracker-container">
      <h1>Focus Tracker & Message History</h1>

      <div className="input-section">
        <input
          ref={inputRef}
          type="text"
          value={message}
          onChange={handleInputChange}
          onFocus={handleFocus}
          placeholder="Type message..."
          className="message-input"
        />
        <button onClick={handleSubmit} className="btn submit-btn">
          Submit
        </button>
        <button onClick={handleFocusButton} className="btn focus-btn">
          Focus Input
        </button>
      </div>

      <div className="focus-info">
        <p><strong>Focus count:</strong> {focusCount}</p>
      </div>

      <MessageHistory messages={messages} historyRef={historyRef} />
    </div>
  );
};
