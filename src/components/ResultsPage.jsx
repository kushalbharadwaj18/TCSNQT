import React, { useState } from 'react';
import { EXAM_SECTIONS } from '../data/examData';

export const ResultsPage = ({ results, onRetake }) => {
  const [expandedSection, setExpandedSection] = useState(null);

  if (!results) {
    return (
      <div className="exam-container">
        <div className="results-container">
          <div className="results-header">
            <h1 className="results-title">No Results Found</h1>
            <p className="results-message">Please take the exam first.</p>
          </div>
        </div>
      </div>
    );
  }

  const calculateOverallQualification = () => {
    // All sections must pass (50% cutoff)
    return results.sectionResults.every((sr) => sr.status === 'passed');
  };

  const isQualified = calculateOverallQualification();

  return (
    <div className="exam-container">
      <div className="exam-header">
        <div className="exam-header-left">
          <h1>TCS NQT - Exam Results</h1>
        </div>
      </div>

      <div className="results-container">
        <div className="results-header">
          <h1 className="results-title">
            {isQualified ? '🎉 Congratulations!' : '📋 Results'}
          </h1>
          <p className="results-message">
            {isQualified
              ? 'You have qualified for the next round!'
              : 'Thank you for taking the exam.'}
          </p>
        </div>

        {/* Individual Section Results */}
        <div className="results-grid">
          {results.sectionResults.map((sectionResult) => (
            <div
              key={sectionResult.sectionId}
              className={`result-card ${sectionResult.status === 'passed' ? 'passed' : 'failed'}`}
            >
              <div className="result-section-name">{sectionResult.sectionName}</div>

              {sectionResult.isCoding ? (
                <>
                  <div className="result-stat">
                    <span className="result-stat-label">Test Cases Passed:</span>
                    <span className="result-stat-value">
                      {sectionResult.score}/{sectionResult.totalTestcases}
                    </span>
                  </div>
                  <div className="result-stat">
                    <span className="result-stat-label">Cutoff Score:</span>
                    <span className="result-stat-value">{sectionResult.cutoff} testcases</span>
                  </div>
                  <div className="result-percentage">
                    {Math.round((sectionResult.score / sectionResult.totalTestcases) * 100)}%
                  </div>
                </>
              ) : (
                <>
                  <div className="result-stat">
                    <span className="result-stat-label">Correct Answers:</span>
                    <span className="result-stat-value">
                      {sectionResult.score}/{sectionResult.totalQuestions}
                    </span>
                  </div>
                  <div className="result-stat">
                    <span className="result-stat-label">Cutoff Score:</span>
                    <span className="result-stat-value">{sectionResult.cutoff} questions</span>
                  </div>
                  <div className="result-percentage">
                    {Math.round((sectionResult.score / sectionResult.totalQuestions) * 100)}%
                  </div>
                </>
              )}

              <div
                className={`cutoff-indicator ${
                  sectionResult.status === 'passed' ? 'passed' : 'failed'
                }`}
              >
                {sectionResult.status === 'passed' ? '✓ Passed' : '✗ Failed'}
              </div>
            </div>
          ))}
        </div>

        {/* Overall Result */}
        <div className="overall-result">
          <div className="overall-result-title">
            Overall Status:{' '}
            <span className={isQualified ? 'qualied' : 'not-qualified'}>
              {isQualified ? 'QUALIFIED' : 'NOT QUALIFIED'}
            </span>
          </div>
          <p style={{ color: '#666', marginBottom: '20px', fontSize: '16px' }}>
            {isQualified
              ? 'You have met all the cutoff requirements. Please wait for further communication regarding the next round.'
              : 'You did not meet the cutoff requirements in all sections. You need to score at least 50% in each section to qualify.'}
          </p>
          <div style={{ fontSize: '14px', color: '#999' }}>
            <strong>Exam Completed:</strong> {new Date(results.completedAt).toLocaleString()}
          </div>
        </div>

        {/* Detailed Question Review */}
        <div style={{ marginTop: '30px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '20px', color: '#333' }}>
            📊 Detailed Answer Review
          </h2>
          {results.sectionResults.map((sectionResult) => (
            <div key={sectionResult.sectionId} style={{ marginBottom: '20px' }}>
              <button
                onClick={() =>
                  setExpandedSection(
                    expandedSection === sectionResult.sectionId ? null : sectionResult.sectionId
                  )
                }
                className="review-section-toggle"
                style={{
                  width: '100%',
                  padding: '15px',
                  backgroundColor: '#f5f5f5',
                  border: '1px solid #e0e0e0',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontSize: '15px',
                  fontWeight: '600',
                  color: '#333',
                  transition: 'all 0.3s',
                }}
                onMouseOver={(e) => (e.target.style.backgroundColor = '#efefef')}
                onMouseOut={(e) => (e.target.style.backgroundColor = '#f5f5f5')}
              >
                <span>{sectionResult.sectionName}</span>
                <span style={{ fontSize: '12px', color: '#666' }}>
                  {sectionResult.score}/{sectionResult.totalQuestions} Correct
                  {expandedSection === sectionResult.sectionId ? ' ▲' : ' ▼'}
                </span>
              </button>

              {expandedSection === sectionResult.sectionId && sectionResult.detailedReview && (
                <div style={{ marginTop: '10px' }}>
                  {sectionResult.detailedReview.map((review, index) => (
                    <div
                      key={index}
                      className={`review-question ${review.isCorrect ? 'correct' : 'incorrect'}`}
                      style={{
                        marginBottom: '15px',
                        padding: '15px',
                        borderRadius: '6px',
                        border: `2px solid ${review.isCorrect ? '#4caf50' : '#f44336'}`,
                        backgroundColor: review.isCorrect ? '#f1f8f4' : '#fdf4f4',
                      }}
                    >
                      {/* Question Number and Status */}
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginBottom: '10px',
                        }}
                      >
                        <span
                          style={{
                            fontSize: '14px',
                            fontWeight: '600',
                            color: '#333',
                          }}
                        >
                          Q{review.questionId}: {review.question}
                        </span>
                        <span
                          style={{
                            padding: '4px 12px',
                            borderRadius: '4px',
                            fontSize: '12px',
                            fontWeight: '600',
                            backgroundColor: review.isCorrect ? '#4caf50' : '#f44336',
                            color: 'white',
                          }}
                        >
                          {review.isCorrect ? '✓ Correct' : '✗ Incorrect'}
                        </span>
                      </div>

                      {/* User Answer and Correct Answer */}
                      <div style={{ marginBottom: '10px' }}>
                        <div style={{ marginBottom: '8px' }}>
                          <strong style={{ fontSize: '13px', color: '#333' }}>Your Answer:</strong>
                          <div
                            style={{
                              marginTop: '5px',
                              padding: '10px',
                              backgroundColor: '#fff',
                              borderRadius: '4px',
                              borderLeft: `3px solid ${review.isCorrect ? '#4caf50' : '#f44336'}`,
                              fontSize: '13px',
                              color: '#555',
                            }}
                          >
                            {review.userAnswer >= 0 && review.userAnswer < review.options.length
                              ? `${String.fromCharCode(65 + review.userAnswer)}) ${review.options[review.userAnswer]}`
                              : '⊘ No answer selected'}
                          </div>
                        </div>

                        {!review.isCorrect && (
                          <div>
                            <strong style={{ fontSize: '13px', color: '#333' }}>Correct Answer:</strong>
                            <div
                              style={{
                                marginTop: '5px',
                                padding: '10px',
                                backgroundColor: '#fff',
                                borderRadius: '4px',
                                borderLeft: '3px solid #4caf50',
                                fontSize: '13px',
                                color: '#2e7d32',
                                fontWeight: '500',
                              }}
                            >
                              {`${String.fromCharCode(65 + review.correctAnswer)}) ${review.options[review.correctAnswer]}`}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Explanation */}
                      <div>
                        <strong style={{ fontSize: '13px', color: '#333' }}>Explanation:</strong>
                        <div
                          style={{
                            marginTop: '5px',
                            padding: '10px',
                            backgroundColor: '#fff',
                            borderRadius: '4px',
                            fontSize: '13px',
                            color: '#666',
                            lineHeight: '1.5',
                            fontStyle: 'italic',
                          }}
                        >
                          {review.explanation}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Statistics Summary */}
        <div style={{ marginTop: '30px', padding: '20px', backgroundColor: '#f5f5f5', borderRadius: '8px' }}>
          <h3 style={{ marginBottom: '15px', fontSize: '16px', fontWeight: '600', color: '#333' }}>
            Qualification Criteria
          </h3>
          <p style={{ fontSize: '14px', color: '#666', marginBottom: '10px' }}>
            To qualify in this exam, you must score at least <strong>50% in each section</strong>.
          </p>
          <p style={{ fontSize: '14px', color: '#666' }}>
            For <strong>coding questions</strong>, the cutoff is{' '}
            <strong>20 test cases out of 40</strong> combined (10 test cases per question × 2 questions).
          </p>
        </div>

        {/* Action Buttons */}
        <div className="result-actions">
          <button className="btn-retake" onClick={onRetake}>
            Take Exam Again
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResultsPage;
