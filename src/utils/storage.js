// LocalStorage Utility Functions

const STORAGE_KEYS = {
  EXAM_STATE: 'tcs_exam_state',
  EXAM_RESULTS: 'tcs_exam_results',
  CURRENT_SUBMISSION: 'tcs_current_submission',
};

export const StorageUtil = {
  // Save exam state
  saveExamState: (state) => {
    try {
      const dataToSave = {
        ...state,
        markedForReview: Object.entries(state.markedForReview).reduce((acc, [key, set]) => {
          acc[key] = Array.from(set);
          return acc;
        }, {}),
      };
      localStorage.setItem(STORAGE_KEYS.EXAM_STATE, JSON.stringify(dataToSave));
      return true;
    } catch (error) {
      console.error('Error saving exam state:', error);
      return false;
    }
  },

  // Load exam state
  loadExamState: () => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.EXAM_STATE);
      if (data) {
        const parsed = JSON.parse(data);
        if (parsed.markedForReview) {
          parsed.markedForReview = Object.entries(parsed.markedForReview).reduce((acc, [key, arr]) => {
            acc[key] = new Set(arr);
            return acc;
          }, {});
        }
        return parsed;
      }
      return null;
    } catch (error) {
      console.error('Error loading exam state:', error);
      return null;
    }
  },

  // Save exam results
  saveResults: (results) => {
    try {
      localStorage.setItem(STORAGE_KEYS.EXAM_RESULTS, JSON.stringify(results));
      return true;
    } catch (error) {
      console.error('Error saving results:', error);
      return false;
    }
  },

  // Load exam results
  loadResults: () => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.EXAM_RESULTS);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error loading results:', error);
      return null;
    }
  },

  // Save current coding submission
  saveCodingSubmission: (submissionData) => {
    try {
      localStorage.setItem(STORAGE_KEYS.CURRENT_SUBMISSION, JSON.stringify(submissionData));
      return true;
    } catch (error) {
      console.error('Error saving submission:', error);
      return false;
    }
  },

  // Load current coding submission
  loadCodingSubmission: () => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CURRENT_SUBMISSION);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error loading submission:', error);
      return null;
    }
  },

  // Clear all exam data
  clearAllExamData: () => {
    try {
      localStorage.removeItem(STORAGE_KEYS.EXAM_STATE);
      localStorage.removeItem(STORAGE_KEYS.CURRENT_SUBMISSION);
      return true;
    } catch (error) {
      console.error('Error clearing data:', error);
      return false;
    }
  },

  // Check if exam has been started
  hasExamStarted: () => {
    return !!localStorage.getItem(STORAGE_KEYS.EXAM_STATE);
  },
};

// Time formatting utilities
export const timeUtils = {
  formatTime: (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hrs > 0) {
      return `${hrs}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  },

  secondsToTime: (seconds) => {
    return {
      hours: Math.floor(seconds / 3600),
      minutes: Math.floor((seconds % 3600) / 60),
      seconds: seconds % 60,
    };
  },
};

// Answer validation
export const answerUtils = {
  getCorrectAnswer: (questions, questionId) => {
    const question = questions.find((q) => q.id === questionId);
    return question ? question.correctAnswer : null;
  },

  isAnswerCorrect: (userAnswer, correctAnswer) => {
    return userAnswer === correctAnswer;
  },

  calculateScore: (responses, questions) => {
    let correct = 0;
    Object.entries(responses).forEach(([questionId, userAnswer]) => {
      const question = questions.find((q) => q.id === parseInt(questionId));
      if (question && userAnswer !== null && userAnswer !== undefined) {
        if (question.correctAnswer === userAnswer) {
          correct++;
        }
      }
    });
    return correct;
  },
};

// Test case executor mock
export const testCaseExecutor = {
  runTestcase: async (code, testcaseInput, language) => {
    // Simulate test case execution
    // In a real app, this would call a backend API
    return {
      passed: Math.random() > 0.5,
      output: 'Sample output',
      expectedOutput: 'Sample output',
      executionTime: '0.5ms',
      memoryUsed: '10MB',
    };
  },

  runAllTestcases: async (code, testcases, language) => {
    // Simulate running all test cases
    const results = testcases.map((tc) => ({
      ...tc,
      passed: Math.random() > 0.5,
      executionTime: '0.5ms',
    }));
    return results;
  },
};
