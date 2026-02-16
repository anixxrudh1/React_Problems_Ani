/**
 * MessageHistory Component
 * Displays the history of messages
 * @param {Array} messages - Array of messages
 * @param {Object} historyRef - Reference to message history
 */
export const MessageHistory = ({ messages, historyRef }) => {
  return (
    <div className="message-history">
      <h3>Messages:</h3>
      {messages.length === 0 ? (
        <p className="no-messages">No messages yet</p>
      ) : (
        <ul>
          {messages.map((msg, index) => (
            <li key={index}>- {msg}</li>
          ))}
        </ul>
      )}
      
      <p className="ref-history">
        <strong>History in Ref (no re-render):</strong> {historyRef.current.join(', ')}
      </p>
    </div>
  );
};
