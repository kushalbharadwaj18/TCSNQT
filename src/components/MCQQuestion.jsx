import React from 'react';

export const MCQQuestion = ({
  question,
  selectedAnswer,
  onAnswerChange,
  onClearAnswer,
  markedForReview,
  onMarkForReview,
}) => {
  if (!question) {
    return <div className="question-container" style={{ padding: '20px', textAlign: 'center', color: '#999' }}>Loading...</div>;
  }

  return (
    <div className="question-container">
      <div className="question-header">
        <div className="question-number">Question {question.id}</div>
        <div className="question-text">{question.question}</div>
        {markedForReview && <div className="question-instruction">✓ Marked for review</div>}
      </div>

      <div className="options-container">
        {question.options.map((option, index) => (
          <label key={index} className={`option ${selectedAnswer === index ? 'selected' : ''}`}>
            <input
              type="radio"
              name={`question-${question.id}`}
              value={index}
              checked={selectedAnswer === index}
              onChange={() => onAnswerChange(index)}
            />
            <span className="option-text">{option}</span>
          </label>
        ))}
      </div>

      <div className="navigation-buttons">
        {selectedAnswer !== null && selectedAnswer !== undefined && (
          <button
            className="btn btn-clear"
            onClick={onClearAnswer}
          >
            Clear Response
          </button>
        )}
        <button
          className={`btn btn-mark-review ${markedForReview ? 'marked' : ''}`}
          onClick={onMarkForReview}
        >
          {markedForReview ? '✓ Marked for Review' : 'Mark for Review'}
        </button>
      </div>
    </div>
  );
};

export default MCQQuestion;
