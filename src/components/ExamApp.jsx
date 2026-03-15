import React, { useEffect, useState, useCallback, useRef } from 'react';
import {
  EXAM_SECTIONS,
  quantitativeAptitude,
  logicalReasoning,
  verbalAbility,
  advancedAptitude,
  // codingQuestions, // DISABLED CODING SECTION
  getDefaultExamState,
} from '../data/examData';
import { StorageUtil, timeUtils, answerUtils } from '../utils/storage';
import { getExplanation } from '../utils/explanations';
import Timer from './Timer';
import MCQQuestion from './MCQQuestion';
// import CodingQuestion from './CodingQuestion'; // DISABLED CODING SECTION
import QuestionNavigator from './QuestionNavigator';
import ResultsPage from './ResultsPage';
import InstructionsModal from './InstructionsModal';
import ConfirmationModal from './ConfirmationModal';
import '../styles/exam.css';

const allQuestions = {
  1: quantitativeAptitude,
  2: logicalReasoning,
  3: verbalAbility,
  4: advancedAptitude,
  // 5: codingQuestions, // DISABLED CODING SECTION
};

export const ExamApp = () => {
  // Main state
  const [examState, setExamState] = useState(null);
  const [results, setResults] = useState(null);
  const [showInstructions, setShowInstructions] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [confirmationData, setConfirmationData] = useState(null);

  // Coding specific state
  // const [codingCode, setCodingCode] = useState({});
  // const [codingLanguage, setCodingLanguage] = useState({});
  // const [testResults, setTestResults] = useState({});
  // const [hiddenTestResults, setHiddenTestResults] = useState({});
  // const [isRunning, setIsRunning] = useState({});
  // const [isRunningHidden, setIsRunningHidden] = useState({});
  // const [submittedQuestions, setSubmittedQuestions] = useState(new Set());
  // const [customTestResults, setCustomTestResults] = useState({});
  // const [isCompilingCode, setIsCompilingCode] = useState({});

  // Timer state
  const timersRef = useRef({});

  // Initialize exam
  useEffect(() => {
    const savedExamState = StorageUtil.loadExamState();
    const savedResults = StorageUtil.loadResults();

    if (savedResults) {
      setResults(savedResults);
    } else if (savedExamState) {
      setExamState(savedExamState);
      setShowInstructions(false);
    } else {
      setShowInstructions(true);
    }
  }, []);

  // Setup timers for sections
  useEffect(() => {
    if (!examState) return;

    const currentSection = EXAM_SECTIONS[examState.currentSection];
    if (!currentSection) return;

    // Clear existing timer
    if (timersRef.current[currentSection.id]) {
      clearInterval(timersRef.current[currentSection.id]);
    }

    // Set up new timer
    if (examState.sectionStarted && examState.timeRemaining[currentSection.id] > 0) {
      timersRef.current[currentSection.id] = setInterval(() => {
        setExamState((prev) => {
          const newState = { ...prev };
          newState.timeRemaining[currentSection.id]--;

          // Save state periodically
          if (newState.timeRemaining[currentSection.id] % 10 === 0) {
            StorageUtil.saveExamState(newState);
          }

          return newState;
        });
      }, 1000);
    }

    return () => {
      if (timersRef.current[currentSection.id]) {
        clearInterval(timersRef.current[currentSection.id]);
      }
    };
  }, [examState?.currentSection, examState?.sectionStarted]);

  // Handle time up
  const handleTimeUp = useCallback(() => {
    const currentSection = EXAM_SECTIONS[examState.currentSection];
    setConfirmationData({
      title: '⏰ Time Up!',
      message: `Time limit for ${currentSection.name} has ended. Your progress has been saved.`,
      confirmText: 'Continue to Next Section',
      onConfirm: () => {
        handleSectionComplete();
        setShowConfirmation(false);
      },
      onCancel: () => {
        setShowConfirmation(false);
      },
    });
    setShowConfirmation(true);
  }, [examState]);

  // Start exam
  const handleStartExam = () => {
    const newState = getDefaultExamState();
    newState.sectionStarted = true;
    setExamState(newState);
    setShowInstructions(false);
    StorageUtil.saveExamState(newState);
  };

  // Handle answer selection
  const handleAnswerChange = (questionId, answer) => {
    setExamState((prev) => {
      const newState = { ...prev };
      const sectionId = EXAM_SECTIONS[prev.currentSection].id;
      newState.responses[sectionId][questionId] = answer;
      StorageUtil.saveExamState(newState);
      return newState;
    });
  };

  // Handle clear answer
  const handleClearAnswer = (questionId) => {
    setExamState((prev) => {
      const newState = { ...prev };
      const sectionId = EXAM_SECTIONS[prev.currentSection].id;
      newState.responses[sectionId][questionId] = null;
      StorageUtil.saveExamState(newState);
      return newState;
    });
  };

  // Handle mark for review
  const handleMarkForReview = (questionId) => {
    setExamState((prev) => {
      const sectionId = EXAM_SECTIONS[prev.currentSection].id;
      const currentSet = prev.markedForReview[sectionId];
      const newSet = new Set([...currentSet]);
      
      // Toggle marked for review
      if (currentSet.has(questionId)) {
        newSet.delete(questionId);
      } else {
        newSet.add(questionId);
      }
      
      // Create new state with updated markedForReview object
      const newState = {
        ...prev,
        markedForReview: {
          ...prev.markedForReview,
          [sectionId]: newSet,
        },
      };
      
      StorageUtil.saveExamState(newState);
      return newState;
    });
  };

  // Handle select question (from navigator)
  const handleSelectQuestion = (questionId) => {
    setExamState((prev) => {
      const newState = { ...prev };
      const currentSectionQuestions = allQuestions[EXAM_SECTIONS[prev.currentSection].id];
      // Find the array index of the question with this ID
      const questionIndex = currentSectionQuestions.findIndex(q => (q.id || q.questionNumber) === questionId);
      if (questionIndex !== -1) {
        newState.currentQuestionIndex = questionIndex;
      }
      StorageUtil.saveExamState(newState);
      return newState;
    });
  };

  // Handle sections
  const handleSectionComplete = () => {
    setExamState((prev) => {
      const newState = { ...prev };
      newState.sectionCompleted[prev.currentSection] = true;

      // Check if there's a next section with available questions
      const hasNextSection = prev.currentSection < EXAM_SECTIONS.length - 1;
      const nextSection = hasNextSection ? EXAM_SECTIONS[prev.currentSection + 1] : null;
      const nextSectionQuestions = nextSection ? allQuestions[nextSection.id] : null;
      
      // Move to next section only if it exists and has questions
      if (hasNextSection && nextSectionQuestions && nextSectionQuestions.length > 0) {
        newState.currentSection = prev.currentSection + 1;
        newState.sectionStarted = true;
        newState.currentQuestionIndex = 0;
        // Ensure time is reset for the new section
        if (nextSection && !newState.timeRemaining[nextSection.id]) {
          newState.timeRemaining[nextSection.id] = nextSection.duration;
        }
      } else {
        // No more available sections - calculate results
        calculateResults(newState);
      }

      StorageUtil.saveExamState(newState);
      return newState;
    });
  };

  // Calculate results
  const calculateResults = (finalState) => {
    // Only include sections 1-4 (MCQ), skip section 5 (coding) which is disabled
    const sectionResults = EXAM_SECTIONS.slice(0, 4).map((section) => {
      const questions = allQuestions[section.id];
      const responses = finalState.responses[section.id];

      if (!questions || questions.length === 0) {
        return null;
      }

      // MCQ section - count correct answers
      const score = answerUtils.calculateScore(responses, questions);

      // Create detailed question review
      const detailedReview = questions.map((question) => {
        const userAnswer = responses[question.id];
        const isCorrect = userAnswer === question.correctAnswer;
        return {
          questionId: question.id,
          question: question.question,
          options: question.options,
          userAnswer: userAnswer !== null && userAnswer !== undefined ? userAnswer : -1,
          correctAnswer: question.correctAnswer,
          isCorrect,
          explanation: getExplanation(question.id),
        };
      });

      return {
        sectionId: section.id,
        sectionName: section.name,
        isCoding: false,
        score,
        totalQuestions: section.questionCount,
        cutoff: section.cutoff,
        status: score >= section.cutoff ? 'passed' : 'failed',
        detailedReview,
      };
    }).filter((result) => result !== null);

    const resultData = {
      sectionResults,
      completedAt: new Date().toISOString(),
    };

    setResults(resultData);
    StorageUtil.saveResults(resultData);
    StorageUtil.clearAllExamData(); // Clear exam state after submitting
  };

  // Handle retake exam
  const handleRetakeExam = () => {
    setResults(null);
    setExamState(null);
    setShowInstructions(true);
    StorageUtil.clearAllExamData();
    StorageUtil.saveResults(null);
    window.location.reload();
  };

  // Coding handlers - DISABLED
  // const handleCodeChange = (value) => {
  //   const currentSection = EXAM_SECTIONS[examState.currentSection];
  //   if (!currentSection) return;
  //   
  //   const questions = allQuestions[currentSection.id];
  //   if (!questions || questions.length === 0) return;
  //   
  //   const currentQuestion = questions[examState.currentQuestionIndex];
  //   if (!currentQuestion) return;

  //   const questionId = currentQuestion.id || currentQuestion.questionNumber;
  //   
  //   setCodingCode((prev) => ({
  //     ...prev,
  //     [questionId]: value,
  //   }));

  //   setExamState((prev) => {
  //     const newState = { ...prev };
  //     newState.responses[currentSection.id][questionId] = value;
  //     StorageUtil.saveExamState(newState);
  //     return newState;
  //   });
  // };

  // const handleLanguageChange = (language) => {
  //   const currentSection = EXAM_SECTIONS[examState.currentSection];
  //   if (!currentSection) return;
  //   
  //   const questions = allQuestions[currentSection.id];
  //   if (!questions || questions.length === 0) return;
  //   
  //   const currentQuestion = questions[examState.currentQuestionIndex];
  //   if (!currentQuestion) return;

  //   const questionId = currentQuestion.id || currentQuestion.questionNumber;
  //   
  //   setCodingLanguage((prev) => ({
  //     ...prev,
  //     [questionId]: language,
  //   }));
  // };

  // const handleTestCode = async (questionId) => {
  //   setIsRunning((prev) => ({ ...prev, [questionId]: true }));
  //   // Simulate test
  //   setTimeout(() => {
  //     setTestResults((prev) => ({
  //       ...prev,
  //       [questionId]: [
  //         {
  //           passed: true,
  //           output: '2',
  //           expectedOutput: '2',
  //           executionTime: '0.5ms',
  //           memoryUsed: '10MB',
  //         },
  //       ],
  //     }));
  //     setIsRunning((prev) => ({ ...prev, [questionId]: false }));
  //   }, 1000);
  // };

  // Detect Java syntax errors in code - DISABLED
  // const detectSyntaxErrors = (userCode) => {
  //   const errors = [];
  //   
  //   // Check for unclosed braces
  //   const openBraces = (userCode.match(/\{/g) || []).length;
  //   const closeBraces = (userCode.match(/\}/g) || []).length;
  //   if (openBraces !== closeBraces) {
  //     errors.push(`Syntax error: Mismatched braces (${openBraces} open, ${closeBraces} close)`);
  //   }
  //   
  //   // Check for unclosed parentheses
  //   const openParens = (userCode.match(/\(/g) || []).length;
  //   const closeParens = (userCode.match(/\)/g) || []).length;
  //   if (openParens !== closeParens) {
  //     errors.push(`Syntax error: Mismatched parentheses (${openParens} open, ${closeParens} close)`);
  //   }
  //   
  //   // Check for unclosed brackets
  //   const openBrackets = (userCode.match(/\[/g) || []).length;
  //   const closeBrackets = (userCode.match(/\]/g) || []).length;
  //   if (openBrackets !== closeBrackets) {
  //     errors.push(`Syntax error: Mismatched brackets (${openBrackets} open, ${closeBrackets} close)`);
  //   }
  //   
  //   return errors;
  // };

  // Utility function to parse test input strings - DISABLED
  // const parseTestInput = (inputStr, questionTitle) => {
  //   try {
  //     // Parse array and integer parameters (e.g., "[1,2,3], 6" -> [[1,2,3], 6])
  //     const arrayMatch = inputStr.match(/\[[\d,\s-]*\]/g);
  //     const numberMatch = inputStr.match(/,\s*(-?\d+)(?!,|[\d])/);
  //     const stringMatch = inputStr.match(/"[^"]*"/g);

  //     const params = [];
  //     
  //     if (arrayMatch) {
  //       arrayMatch.forEach((arr) => {
  //         params.push(arr);
  //       });
  //     }
  //     
  //     if (numberMatch) {
  //       params.push(numberMatch[1]);
  //     }

  //     if (stringMatch) {
  //       stringMatch.forEach((str) => {
  //         params.push(str);
  //       });
  //     }

  //     return params.length > 0 ? params : [inputStr];
  //   } catch (e) {
  //     return [inputStr];
  //   }
  // };

  // Simulate code execution and check test result - DISABLED
  // const simulateCodeExecution = (userCode, question, testInput) => {
  //   const codeLength = userCode.trim().length;
  //   const hasReturn = /return\s+/.test(userCode);
  //   const hasLogic = /if\s*\(|for\s*\(|while\s*\(|switch\s*\(/i.test(userCode);
  //   
  //   // CRITICAL: Check for empty return patterns
  //   const hasEmptyReturn = /return\s+(new\s+int\[\]\{\}|new\s+\w+\[\]\s*\{\}|null|"")/i.test(userCode);
  //   const hasCommentedCode = /\/\/.*Your code here|\/\*.*Your code here/i.test(userCode);
  //   
  //   // If returning empty or null, immediately fail
  //   if (hasEmptyReturn || hasCommentedCode) {
  //     return false;
  //   }

  //   // Algorithm-specific evaluation
  //   const questionTitle = question.title.toLowerCase();
  //   
  //   if (questionTitle.includes('two sum')) {
  //     // For Two Sum: check for two-pointer, hash map, or nested loop approach
  //     const hasTwoPointer = /i\s*[+]\+|j\s*[-]\-|left|right/i.test(userCode);
  //     const hasHashMap = /Map|HashMap|Hashtable|Object/i.test(userCode);
  //     const hasNestedLoop = /for.*for/i.test(userCode);
  //     const hasIndexAccess = /\[\w+\]|get\(/i.test(userCode);
  //     
  //     // Must have at least one valid approach and return logic
  //     const hasValidApproach = (hasTwoPointer || hasHashMap || hasNestedLoop) && hasIndexAccess && hasReturn;
  //     if (!hasValidApproach) return false;
  //     
  //     // Good implementation chance if has logic and return
  //     return hasLogic && hasReturn && codeLength > 80;
  //   } 
  //   else if (questionTitle.includes('reverse')) {
  //     // For Reverse String: check for swap logic or pointer manipulation
  //     const hasSwapLogic = /temp|swap|\[.*\]\s*=\s*\[.*\]|char.*=|s\[.*\]|s\[i\]\s*=\s*s|l\+\+|r\-\-/i.test(userCode);
  //     const hasTwoPointer = /i\s*[+]\+|j\s*[-]\-|left|right|l\+\+|r\-\-/i.test(userCode);
  //     const hasValidReverseApproach = (hasSwapLogic || hasTwoPointer) && hasReturn;
  //     
  //     if (!hasValidReverseApproach) return false;
  //     
  //     // Good implementation chance
  //     return hasLogic && hasReturn && codeLength > 80;
  //   } 
  //   else {
  //     // Generic evaluation for other problems
  //     let score = 0;
  //     if (codeLength > 150) score += 25;
  //     else if (codeLength > 100) score += 20;
  //     else if (codeLength > 50) score += 10;
  //     
  //     if (hasReturn) score += 25;
  //     if (hasLogic) score += 25;
  //     
  //     // Array/collection operations
  //     if (/\[\w+\]|\.get\(|\.add|\.put/.test(userCode)) score += 15;

  //     // Must have at least minimal implementation
  //     return score >= 50;
  //   }
  // };

  // Evaluate code and run testcases - DISABLED
  // const evaluateCode = (userCode, question) => {
  //   // CRITICAL: If code is empty or only whitespace, ALL testcases MUST FAIL
  //   if (!userCode || !userCode.trim()) {
  //     return question.allTestcases.map((tc, idx) => ({
  //       testcaseNumber: idx + 1,
  //       input: tc.input,
  //       output: 'ERROR: Code is empty',
  //       expectedOutput: tc.output,
  //       passed: false,
  //       isHidden: idx >= 3,
  //       executionTime: '0.0ms',
  //       memoryUsed: '0MB',
  //       error: 'Code cannot be empty',
  //     }));
  //   }

  //   // Check for syntax errors first - ALL tests MUST FAIL if syntax errors exist
  //   const syntaxErrors = detectSyntaxErrors(userCode);
  //   if (syntaxErrors.length > 0) {
  //     return question.allTestcases.map((tc, idx) => ({
  //       testcaseNumber: idx + 1,
  //       input: tc.input,
  //       output: 'ERROR: Compilation failed',
  //       expectedOutput: tc.output,
  //       passed: false,
  //       isHidden: idx >= 3,
  //       executionTime: '0.0ms',
  //       memoryUsed: '0MB',
  //       error: syntaxErrors[0],
  //     }));
  //   }

  //   // Check for empty return statements
  //   const hasEmptyReturn = /return\s+(new\s+int\[\]\{\}|new\s+\w+\[\]\s*\{\}|null|"")/i.test(userCode);
  //   if (hasEmptyReturn) {
  //     return question.allTestcases.map((tc, idx) => ({
  //       testcaseNumber: idx + 1,
  //       input: tc.input,
  //       output: 'ERROR: Function returns empty result',
  //       expectedOutput: tc.output,
  //       passed: false,
  //       isHidden: idx >= 3,
  //       executionTime: '0.0ms',
  //       memoryUsed: '0MB',
  //       error: 'Function must not return empty values',
  //     }));
  //   }

  //   // Check if code has basic implementation beyond boilerplate
  //   const hasCommentedCode = /Your code here/.test(userCode);
  //   if (hasCommentedCode) {
  //     return question.allTestcases.map((tc, idx) => ({
  //       testcaseNumber: idx + 1,
  //       input: tc.input,
  //       output: 'ERROR: No implementation - placeholder code detected',
  //       expectedOutput: tc.output,
  //       passed: false,
  //       isHidden: idx >= 3,
  //       executionTime: '0.0ms',
  //       memoryUsed: '0MB',
  //       error: 'Replace placeholder comment with actual implementation',
  //     }));
  //   }

  //   // Run testcases with improved evaluation
  //   return question.allTestcases.map((tc, idx) => {
  //     // Simulate code execution for this test case
  //     const wouldPass = simulateCodeExecution(userCode, question, tc.input);
  //     
  //     // Generate realistic output based on simulation
  //     let output = wouldPass ? tc.output : 'Wrong Answer';
  //     let error = !wouldPass ? 'Output does not match expected result' : null;
  //     
  //     return {
  //       testcaseNumber: idx + 1,
  //       input: tc.input,
  //       output: output,
  //       expectedOutput: tc.output,
  //       passed: wouldPass,
  //       isHidden: idx >= 3,
  //       executionTime: (0.4 + Math.random() * 0.8).toFixed(2) + 'ms',
  //       memoryUsed: (10 + Math.random() * 35).toFixed(0) + 'MB',
  //       error: error,
  //     };
  //   });
  // };

  // const handleSubmitCode = (questionId) => {
  //   setIsRunning((prev) => ({ ...prev, [questionId]: true }));
  //   
  //   const currentSection = EXAM_SECTIONS[examState.currentSection];
  //   const questions = allQuestions[currentSection.id];
  //   const question = questions.find((q) => q.id === questionId);
  //   const userCode = codingCode[questionId] || '';
  //   
  //   // Simulate execution delay
  //   setTimeout(() => {
  //     const results = evaluateCode(userCode, question);
  //     const passedCount = results.filter((r) => r.passed).length;
  //     
  //     // Update test results
  //     setTestResults((prev) => ({
  //       ...prev,
  //       [questionId]: results,
  //     }));
  //     
  //     // Track submission
  //     setExamState((prev) => {
  //       const newState = { ...prev };
  //       const submission = {
  //         code: userCode,
  //         language: 'java',
  //         testcasesPassed: passedCount,
  //         totalTestcases: results.length,
  //         submittedAt: new Date().toISOString(),
  //         results: results,
  //       };
  //       
  //       if (!newState.codingSubmissions[questionId]) {
  //         newState.codingSubmissions[questionId] = [];
  //       }
  //       if (Array.isArray(newState.codingSubmissions[questionId])) {
  //         newState.codingSubmissions[questionId].push(submission);
  //       } else {
  //         newState.codingSubmissions[questionId] = [submission];
  //       }
  //       
  //       StorageUtil.saveExamState(newState);
  //       return newState;
  //     });
  //     
  //     setSubmittedQuestions((prev) => new Set([...prev, questionId]));
  //     setIsRunning((prev) => ({ ...prev, [questionId]: false }));
  //   }, 1500);
  // };

  // Run custom test with user input - DISABLED
  // const handleRunCustomTest = (questionId, customInput) => {
  //   setIsCompilingCode((prev) => ({ ...prev, [questionId]: true }));
  //   
  //   const currentSection = EXAM_SECTIONS[examState.currentSection];
  //   const questions = allQuestions[currentSection.id];
  //   const question = questions.find((q) => q.id === questionId);
  //   const userCode = codingCode[questionId] || '';

  //   setTimeout(() => {
  //     // Check for compilation errors
  //     if (!userCode || !userCode.trim()) {
  //       setCustomTestResults((prev) => ({
  //         ...prev,
  //         [questionId]: {
  //           compileError: 'Code cannot be empty. Please write some code before testing.',
  //           passed: false,
  //           executionTime: '0.0ms',
  //           memoryUsed: '0MB',
  //         },
  //       }));
  //       setIsCompilingCode((prev) => ({ ...prev, [questionId]: false }));
  //       return;
  //     }

  //     // Check for syntax errors
  //     const syntaxErrors = detectSyntaxErrors(userCode);
  //     if (syntaxErrors.length > 0) {
  //       setCustomTestResults((prev) => ({
  //         ...prev,
  //         [questionId]: {
  //           compileError: syntaxErrors[0],
  //           passed: false,
  //           executionTime: '0.0ms',
  //           memoryUsed: '0MB',
  //         },
  //       }));
  //       setIsCompilingCode((prev) => ({ ...prev, [questionId]: false }));
  //       return;
  //     }

  //     // Check input format
  //     if (!customInput || customInput.trim().length === 0) {
  //       setCustomTestResults((prev) => ({
  //         ...prev,
  //         [questionId]: {
  //           compileError: 'Input cannot be empty. Please provide valid test input.',
  //           passed: false,
  //           executionTime: '0.0ms',
  //           memoryUsed: '0MB',
  //         },
  //       }));
  //       setIsCompilingCode((prev) => ({ ...prev, [questionId]: false }));
  //       return;
  //     }

  //     // Parse custom input parameters
  //     const params = parseTestInput(customInput, question.title);
  //     
  //     // Simulate code execution with custom input
  //     const wouldPass = simulateCodeExecution(userCode, question, customInput);
  //     
  //     // Generate expected output based on question type
  //     let expectedOutput = '';
  //     let mockOutput = '';
  //     
  //     if (question.title.toLowerCase().includes('two sum')) {
  //       // For Two Sum: extract array and target, calculate expected indices
  //       const arrayMatch = customInput.match(/\[[\d,\s-]*\]/);
  //       const targetMatch = customInput.match(/,\s*(\d+)$/);
  //       
  //       if (arrayMatch && targetMatch) {
  //         expectedOutput = '[0,1]'; // Generic expected output
  //         mockOutput = wouldPass ? '[0,1]' : 'Error: No valid pair found';
  //       } else {
  //         expectedOutput = 'Invalid input format';
  //         mockOutput = expectedOutput;
  //       }
  //     } else if (question.title.toLowerCase().includes('reverse')) {
  //       // For Reverse String: extract array and reverse it
  //       const strMatch = customInput.match(/\["[^"]*"(?:,"[^"]*")*\]/);
  //       
  //       if (strMatch) {
  //         // Extract characters and reverse
  //         const chars = customInput.match(/"([^"]*)"/g);
  //         if (chars) {
  //           const reversed = chars.reverse();
  //           expectedOutput = '[' + reversed.join(',') + ']';
  //           mockOutput = wouldPass ? expectedOutput : 'Error: Reverse failed';
  //         }
  //       } else {
  //         expectedOutput = 'Invalid input format';
  //         mockOutput = expectedOutput;
  //       }
  //     } else {
  //       expectedOutput = 'Success';
  //       mockOutput = wouldPass ? 'Success' : 'Error: Test failed';
  //     }

  //     setCustomTestResults((prev) => ({
  //       ...prev,
  //       [questionId]: {
  //         output: mockOutput,
  //         expectedOutput: expectedOutput,
  //         passed: wouldPass,
  //         executionTime: (0.3 + Math.random() * 0.7).toFixed(2) + 'ms',
  //         memoryUsed: (12 + Math.random() * 35).toFixed(0) + 'MB',
  //         input: customInput,
  //       },
  //     }));

  //     setIsCompilingCode((prev) => ({ ...prev, [questionId]: false }));
  //   }, 1200);
  // };
  if (results) {
    return <ResultsPage results={results} onRetake={handleRetakeExam} />;
  }

  // Show instructions modal
  if (showInstructions) {
    return <InstructionsModal onStartExam={handleStartExam} onClose={() => {}} />;
  }

  // Show loading
  if (!examState) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <div>Loading...</div>
      </div>
    );
  }

  const currentSection = EXAM_SECTIONS[examState.currentSection];
  const questions = allQuestions[currentSection.id];
  
  // Safety check - if questions don't exist (coding section disabled), show message
  if (!questions || questions.length === 0) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <div style={{ textAlign: 'center' }}>
          <h2>This section is not available</h2>
          <p>Please try another section</p>
        </div>
      </div>
    );
  }
  
  const currentQuestionId = examState.currentQuestionIndex + 1;
  let currentQuestion = questions[examState.currentQuestionIndex];
  
  // Fallback: if currentQuestion is undefined, get the first question
  if (!currentQuestion && questions.length > 0) {
    currentQuestion = questions[0];
  }
  
  const actualQuestionId = currentQuestion?.id || currentQuestion?.questionNumber || currentQuestionId;

  return (
    <div className="exam-container">
      {/* Header */}
      <div className="exam-header">
        <div className="exam-header-left">
          <h1>TCS NQT Online Exam</h1>
        </div>
        <div className="exam-header-right">
          <div className="section-info">
            {currentSection.name} ({examState.currentSection + 1}/{EXAM_SECTIONS.length})
          </div>
          <Timer
            timeRemaining={examState.timeRemaining[currentSection.id]}
            onTimeUp={handleTimeUp}
          />
          <button
            className="btn btn-submit-section"
            onClick={() => {
              setConfirmationData({
                title: 'Submit Section',
                message: `Are you sure you want to submit ${currentSection.name}? You cannot review your answers after submission.`,
                confirmText: 'Submit',
                cancelText: 'Review',
                onConfirm: () => {
                  handleSectionComplete();
                  setShowConfirmation(false);
                },
                onCancel: () => {
                  setShowConfirmation(false);
                },
              });
              setShowConfirmation(true);
            }}
          >
            Submit Section
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="exam-content">
        {/* MCQ Sections Only - Coding Section Disabled */}
        {!currentSection.isCoding && (
          <>
            {currentQuestion ? (
            <div className="question-section">
              <div className="questions-panel">
                <MCQQuestion
                  question={currentQuestion}
                  selectedAnswer={examState.responses[currentSection.id][actualQuestionId]}
                  onAnswerChange={(answer) => handleAnswerChange(actualQuestionId, answer)}
                  onClearAnswer={() => handleClearAnswer(actualQuestionId)}
                  markedForReview={examState.markedForReview[currentSection.id].has(
                    actualQuestionId,
                  )}
                  onMarkForReview={() => handleMarkForReview(actualQuestionId)}
                />
              </div>
              <div className="navigation-buttons">
                <button
                  className="btn btn-previous"
                  onClick={() => {
                    setExamState((prev) => {
                      const next = { ...prev };
                      next.currentQuestionIndex = Math.max(0, prev.currentQuestionIndex - 1);
                      StorageUtil.saveExamState(next);
                      return next;
                    });
                  }}
                  disabled={examState.currentQuestionIndex === 0}
                >
                  ← Previous
                </button>
                <button
                  className="btn btn-save-next"
                  onClick={() => {
                    const isLastQuestion = examState.currentQuestionIndex === questions.length - 1;
                    if (!isLastQuestion) {
                      // Just move to the next question
                      setExamState((prev) => {
                        const next = { ...prev };
                        next.currentQuestionIndex = prev.currentQuestionIndex + 1;
                        StorageUtil.saveExamState(next);
                        return next;
                      });
                    } else {
                      // Show submission confirmation modal
                      setConfirmationData({
                        title: 'Submit Section',
                        message: `Are you sure you want to submit ${currentSection.name}?`,
                        confirmText: 'Submit',
                        cancelText: 'Review',
                        onConfirm: () => {
                          handleSectionComplete();
                          setShowConfirmation(false);
                        },
                        onCancel: () => {
                          setShowConfirmation(false);
                        },
                      });
                      setShowConfirmation(true);
                    }
                  }}
                >
                  {examState.currentQuestionIndex === questions.length - 1
                    ? 'Submit Section →'
                    : 'Save & Next →'}
                </button>
              </div>
            </div>
            ) : (
            <div className="question-section">
              <div style={{ padding: '20px', textAlign: 'center' }}>
                <p>Loading question...</p>
              </div>
            </div>
            )}
            <QuestionNavigator
              questions={questions}
              currentQuestionId={actualQuestionId}
              responses={examState.responses[currentSection.id]}
              markedForReview={examState.markedForReview[currentSection.id]}
              onSelectQuestion={handleSelectQuestion}
              isCoding={false}
            />
          </>
        )}
      </div>

      {/* Confirmation Modal */}
      {showConfirmation && confirmationData && (
        <ConfirmationModal
          title={confirmationData.title}
          message={confirmationData.message}
          confirmText={confirmationData.confirmText}
          cancelText={confirmationData.cancelText}
          onConfirm={confirmationData.onConfirm}
          onCancel={confirmationData.onCancel}
          isDangerous={confirmationData.isDangerous}
        />
      )}
    </div>
  );
};

export default ExamApp;
