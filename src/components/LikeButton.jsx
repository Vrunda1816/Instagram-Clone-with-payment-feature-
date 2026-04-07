import React from 'react';

const LikeButton = ({ likes, setLikes }) => {
  const handleLike = () => {
    setLikes(likes + 1);
  };

  return (
    <button onClick={handleLike} className="btn btn-outline-secondary">
      ❤️ {likes}
    </button>
  );
};

export default LikeButton;
