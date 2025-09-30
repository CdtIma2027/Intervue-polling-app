import React, { useState, useEffect } from 'react';
import { socket } from '../socket';
import ResultsChart from '../components/ResultsChart';
import Chat from '../components/Chat';

function StudentPage() {
  const [name, setName] = useState('');
  const [hasJoined, setHasJoined] = useState(false);
  const [poll, setPoll] = useState(null);
  const [results, setResults] = useState(null);
  const [hasVoted, setHasVoted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(null);

  useEffect(() => {
    const onNewQuestion = (data) => { setPoll(data); setResults(null); setHasVoted(false); };
    const onUpdateResults = (data) => setResults(data);
    const onTimerUpdate = (time) => setTimeLeft(time);
    const onPollEnded = () => { setTimeLeft(0); setHasVoted(true); };
    socket.on('server:new-question', onNewQuestion);
    socket.on('server:update-results', onUpdateResults);
    socket.on('server:timer-update', onTimerUpdate);
    socket.on('server:poll-ended', onPollEnded);
    return () => {
      socket.off('server:new-question', onNewQuestion);
      socket.off('server:update-results', onUpdateResults);
      socket.off('server:timer-update', onTimerUpdate);
      socket.off('server:poll-ended', onPollEnded);
    };
  }, []);

  const handleJoin = (e) => {
    e.preventDefault();
    if (name.trim()) {
      socket.emit('student:join', { name });
      setHasJoined(true);
    }
  };

  const handleVote = (option) => {
    socket.emit('student:submit-answer', option);
    setHasVoted(true);
  };

  if (!hasJoined) {
    return (
      <div className="card">
        <h1>Let's Get Started</h1>
        <p>Please enter your name to join the session.</p>
        <form onSubmit={handleJoin}>
          <input type="text" className="figma-input" placeholder="Enter your name" value={name} onChange={(e) => setName(e.target.value)} required />
          <button type="submit" className="figma-button">Join</button>
        </form>
      </div>
    );
  }

  if (poll) {
    if (hasVoted) {
      return (
        <div className="card">
          <ResultsChart question={poll.question} results={results || {}} />
          <Chat username={name} />
        </div>
      );
    } else {
      return (
        <div className="card">
          <h1>{poll.question}</h1>
          <h2 style={{color: '#A0A0B0'}}>Time Left: {timeLeft !== null ? timeLeft : '...'}s</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {poll.options.map((option) => (
              <button key={option} className="figma-button" onClick={() => handleVote(option)} disabled={timeLeft === 0}>
                {option}
              </button>
            ))}
          </div>
          <Chat username={name} />
        </div>
      );
    }
  }

  return (
    <div className="card">
      <h2>Waiting for the teacher to ask a question...</h2>
      <Chat username={name} />
    </div>
  );
}
export default StudentPage;