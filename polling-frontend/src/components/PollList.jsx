import React from "react";

const PollList = ({ polls, onSelect }) => {
  return (
    <div className="card">
      <h2>🗂 Polls</h2>

      {polls.map((poll) => (
        <div
          key={poll.id}
          className="poll-item"
          onClick={() => onSelect(poll)}
        >
          {poll.question}
        </div>
      ))}
    </div>
  );
};

export default PollList;