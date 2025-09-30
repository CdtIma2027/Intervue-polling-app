import React, { useState, useEffect } from 'react';
import { socket } from '../socket';
import ResultsChart from '../components/ResultsChart';
import Chat from '../components/Chat';

function TeacherPage() {
  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState(['', '', '', '']);
  const [timeLimit, setTimeLimit] = useState(60);
  const [poll, setPoll] = useState(null);
  const [results, setResults] = useState(null);
  const [students, setStudents] = useState({});
  const [pastPolls, setPastPolls] = useState([]);
  const [showPastPolls, setShowPastPolls] = useState(false);

  useEffect(() => {
    socket.emit('teacher:identify');
    const onStudentListUpdate = (list) => setStudents(list);
    socket.on('server:student-list-update', onStudentListUpdate);
    const onUpdateResults = (data) => setResults(data);
    socket.on('server:update-results', onUpdateResults);
    return () => {
      socket.off('server:student-list-update', onStudentListUpdate);
      socket.off('server:update-results', onUpdateResults);
    };
  }, []);

  const handleOptionChange = (index, value) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const filteredOptions = options.filter(opt => opt.trim() !== '');
    if (question.trim() && filteredOptions.length > 1) {
      const newPoll = { question, options: filteredOptions, timeLimit };
      socket.emit('teacher:ask-question', newPoll);
      setPoll(newPoll);
    } else {
      alert('Please enter a question and at least two options.');
    }
  };
  
  const handleAskNewQuestion = () => {
    setPoll(null);
    setResults(null);
    setQuestion('');
    setOptions(['', '', '', '']);
    setTimeLimit(60);
  };

  const handleRemoveStudent = (studentId) => {
    socket.emit('teacher:remove-student', studentId);
  };

  const handleViewPastPolls = async () => {
    try {
      const response = await fetch('http://localhost:4000/api/past-polls');
      const data = await response.json();
      setPastPolls(data);
      setShowPastPolls(true);
    } catch (error) {
      console.error('Failed to fetch past polls:', error);
      alert('Could not load past polls.');
    }
  };

  if (showPastPolls) {
    return (
      <div className="card" style={{maxWidth: '700px'}}>
        <h2>Past Poll Results</h2>
        <button className="figma-button" onClick={() => setShowPastPolls(false)}>Back to Dashboard</button>
        {pastPolls.length > 0 ? pastPolls.map((p, i) => (
          <div key={i} className="past-poll-item"><ResultsChart question={p.question} results={p.votes} /></div>
        )) : <p>No past polls found.</p>}
        <Chat username="Teacher" />
      </div>
    );
  }

  if (poll) {
    return (
      <div className="card">
        <ResultsChart question={poll.question} results={results || {}} />
        <button className="figma-button" onClick={handleAskNewQuestion}>Ask a New Question</button>
        <Chat username="Teacher" />
      </div>
    );
  }

  return (
    <div className="card" style={{maxWidth: '600px'}}>
      <h1>Teacher Dashboard</h1>
      <button className="figma-button" onClick={handleViewPastPolls}>View Past Polls</button>
      <form onSubmit={handleSubmit} style={{ margin: '20px 0', textAlign: 'left' }}>
        <label>Question</label>
        <input type="text" className="figma-input" placeholder="Enter your question" value={question} onChange={(e) => setQuestion(e.target.value)} required />
        <label>Options</label>
        {options.map((option, index) => (
          <input key={index} type="text" className="figma-input" placeholder={`Option ${index + 1}`} value={option} onChange={(e) => handleOptionChange(index, e.target.value)} />
        ))}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
          <label>Time Limit:</label>
          <input type="number" className="figma-input" value={timeLimit} onChange={(e) => setTimeLimit(Number(e.target.value))} min="10" max="300" style={{ width: '80px', marginBottom: 0 }}/>
        </div>
        <button type="submit" className="figma-button" style={{width: '100%'}}>Ask Question</button>
      </form>
      <div className="student-list">
        <h3>Connected Students ({Object.keys(students).length})</h3>
        {Object.keys(students).length > 0 ? (
          <ul>{Object.entries(students).map(([id, name]) => (
              <li key={id}>
                {name}
                <button className="figma-button remove-btn" onClick={() => handleRemoveStudent(id)}>Remove</button>
              </li>
          ))}</ul>
        ) : (<p>No students have joined yet.</p>)}
      </div>
      <Chat username="Teacher" />
    </div>
  );
}
export default TeacherPage;