import React from 'react';
import './ResultsChart.css';

function ResultsChart({ question, results }) {
  const totalVotes = Object.values(results).reduce((sum, count) => sum + count, 0);

  return (
    <div className="results-card">
      <h3>{question}</h3>
      <div className="results-list">
        {Object.entries(results).map(([option, votes]) => {
          const percentage = totalVotes === 0 ? 0 : Math.round((votes / totalVotes) * 100);
          return (
            <div key={option} className="result-option">
              <div className="result-bar" style={{ width: `${percentage}%` }}>
                <span className="option-text">{option}</span>
                <span className="option-percent">{percentage}%</span>
              </div>
              <span className="option-votes">{votes} Votes</span>
            </div>
          );
        })}
      </div>
      <p className="total-votes">Total Votes: {totalVotes}</p>
    </div>
  );
}
export default ResultsChart;