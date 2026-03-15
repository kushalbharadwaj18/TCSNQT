import React from 'react';
import { EXAM_SECTIONS } from '../data/examData';

export const InstructionsModal = ({ onStartExam, onClose }) => {
  return (
    <div className="modal-overlay">
      <div className="modal-content instruction-modal">
        <div className="modal-header">📋 TCS NQT Exam Instructions</div>

        <div className="modal-body">
          <h4 style={{ marginBottom: '10px', color: '#333' }}>Exam Overview:</h4>
          <p style={{ marginBottom: '15px', fontSize: '14px', color: '#666', lineHeight: '1.6' }}>
            This is a comprehensive aptitude and coding examination. Read all instructions carefully
            before starting. You will have separate time limits for each section. Once a section is
            completed, you cannot return to it.
          </p>

          <h4 style={{ marginBottom: '10px', color: '#333' }}>Sections & Time Limits:</h4>
          <div className="instruction-grid">
            {EXAM_SECTIONS.map((section) => (
              <div key={section.id} className="instruction-item">
                <div className="instruction-section">{section.name}</div>
                <div className="instruction-questions">{section.questionCount} questions</div>
                <div className="instruction-time">
                  {section.duration / 60} minute{section.duration / 60 !== 1 ? 's' : ''}
                </div>
              </div>
            ))}
          </div>

          {/* <h4 style={{ marginBottom: '10px', marginTop: '15px', color: '#333' }}>
            Important Guidelines:
          </h4>
          <ul style={{ fontSize: '14px', color: '#666', lineHeight: '1.8', marginLeft: '20px' }}>
            <li>Each section has a fixed time limit - use your time wisely</li>
            <li>You can mark questions for review and revisit them within the section</li>
            <li>
              Once you submit a section or time runs out, you cannot go back to that section
            </li>
            <li>For MCQs, select one correct answer from the given options</li>
            <li>For coding questions, write code in the provided editor</li>
            <li>
              Coding questions have 20 test cases total (3 visible + 17 hidden) - 20 testcases
              combined is the cutoff
            </li>
            <li>You can test your code before final submission</li>
            <li>
              To qualify: Score at least 50% in each MCQ section and 20/40 testcases in coding
            </li>
          </ul> */}

          {/* <h4 style={{ marginBottom: '10px', marginTop: '15px', color: '#333' }}>
            Question Status:
          </h4>
          <ul style={{ fontSize: '14px', color: '#666', lineHeight: '1.8', marginLeft: '20px' }}>
            <li>
              <span style={{ color: '#999' }}>⬜ Gray</span> - Not Attempted
            </li>
            <li>
              <span style={{ color: '#4caf50' }}>🟩 Green</span> - Attempted
            </li>
            <li>
              <span style={{ color: '#2196f3' }}>🟦 Blue</span> - Marked for Review
            </li>
          </ul> */}

          {/* <h4 style={{ marginBottom: '10px', marginTop: '15px', color: '#333' }}>General Tips:</h4>
          <ul style={{ fontSize: '14px', color: '#666', lineHeight: '1.8', marginLeft: '20px' }}>
            <li>Read questions carefully before answering</li>
            <li>Use the "Mark for Review" feature to revisit difficult questions</li>
            <li>
              Do not close or refresh the browser during the exam - your progress is auto-saved
            </li>
            <li>Use the calculator feature if needed (if available)</li>
            <li>Manage your time effectively across all sections</li>
          </ul> */}
        </div>

        <div className="modal-buttons">
          {/* <button className="modal-btn modal-btn-cancel" onClick={onClose}>
            Cancel
          </button> */}
          <button className="modal-btn modal-btn-confirm" onClick={onStartExam}>
            Start Exam
          </button>
        </div>
      </div>
    </div>
  );
};

export default InstructionsModal;
