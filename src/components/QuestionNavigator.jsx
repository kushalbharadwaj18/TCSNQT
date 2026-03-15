import React, { useMemo } from 'react';

export const QuestionNavigator = ({
  questions,
  currentQuestionId,
  responses,
  markedForReview,
  onSelectQuestion,
  isCoding = false,
}) => {
  const legend = useMemo(
    () => [
      {
        label: 'Not Attempted',
        color: 'white',
        borderColor: '#ddd',
      },
      {
        label: 'Attempted',
        color: '#e8f5e9',
      },
      {
        label: 'Marked for Review',
        color: '#e3f2fd',
      },
    ],
    [],
  );

  return (
    <div className="question-navigator">
      <div className="navigator-header">{isCoding ? 'Coding Questions' : 'Questions'}</div>

      <div className="question-grid">
        {questions.map((question) => {
          let className = 'question-btn not-attempted';
          const questionId = question.id || question.questionNumber;

          if (currentQuestionId === questionId) {
            className += ' current';
          } else if (markedForReview.has(questionId)) {
            className = 'question-btn marked-review';
          } else if (responses[questionId] !== undefined && responses[questionId] !== null) {
            className = 'question-btn attempted';
          }

          return (
            <button
              key={questionId}
              className={className}
              onClick={() => onSelectQuestion(questionId)}
              title={`Question ${questionId}`}
            >
              {questionId}
            </button>
          );
        })}
      </div>

      <div className="legend">
        {legend.map((item, idx) => (
          <div key={idx} className="legend-item">
            <div
              className="legend-color"
              style={{
                backgroundColor: item.color,
                borderColor: item.borderColor || '#2196f3',
              }}
            ></div>
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuestionNavigator;
