
import { useState } from "react";

function Message() {
  const [showMessage, setShowMessage] = useState(false);

  return (
    <div>
      <h2>Message Example</h2>

      <button onClick={() => setShowMessage(!showMessage)}>
        {showMessage ? "Hide Message" : "Show Message"}
      </button>

      {showMessage && (
       <p>You are learning React successfully!</p>
      )}
    </div>
  );
}

export default Message;
