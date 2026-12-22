
import { useState } from "react";
import "./LikeButton.css";

function LikeButton() {
  const [likes, setLikes] = useState(0);

  function handleLike() {
    setLikes(likes + 1);
  }

  function handleUnlike() {
    if (likes > 0) {
      setLikes(likes - 1);
    }
  }

  return (
    <div className="like-container">
      <h2>Likes: {likes}</h2>

      <button className="like-btn" onClick={handleLike}>
        Like
      </button>

      <button className="unlike-btn" onClick={handleUnlike}>
        Unlike
      </button>
    </div>
  );
}

export default LikeButton;
