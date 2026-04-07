import React from "react";

const Results = ({ poll }) => {
  const totalVotes = poll.options.reduce(
    (sum, opt) => sum + opt.votes,
    0
  );

  return (
    <div className="card">
      <h2>📈 Live Results</h2>

      {poll.options.map((opt) => {
        const percentage = totalVotes
          ? ((opt.votes / totalVotes) * 100).toFixed(1)
          : 0;

        return (
          <div key={opt.id} className="result-item">
            <div className="result-text">
              {opt.text}
              <span>
                {opt.votes} votes ({percentage}%)
              </span>
            </div>

            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${percentage}%` }}
              ></div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Results;