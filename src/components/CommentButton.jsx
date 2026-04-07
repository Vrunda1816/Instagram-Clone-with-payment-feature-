import React, { useState } from 'react';

const CommentButton = ({ comments, setComments }) => {
  const [commentText, setCommentText] = useState('');

  const handleComment = () => {
    setComments([...comments, commentText]);
    setCommentText('');
  };

  return (
    <div className="d-flex">
      <input
        type="text"
        value={commentText}
        onChange={(e) => setCommentText(e.target.value)}
        placeholder="Add a comment"
        className="form-control"
      />
      <button onClick={handleComment} className="btn btn-outline-primary ml-2">
        Post
      </button>
    </div>
  );
};

export default CommentButton;
