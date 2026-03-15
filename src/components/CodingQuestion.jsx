import React, { useState, useRef, useEffect } from 'react';
import Editor from '@monaco-editor/react';

export const CodingQuestion = ({
  question,
  code,
  language,
  onCodeChange,
  onLanguageChange,
  onTest,
  onSubmit,
  onRunHidden,
  testResults,
  hiddenTestResults,
  isRunning,
  isRunningHidden,
  isSubmitted = false,
  isLastQuestion = false,
  onRunCustomTest,
  customTestResults,
  isCompilingCode = false,
}) => {
  const [sampleTestsExpanded, setSampleTestsExpanded] = useState(true);
  const [customTestInput, setCustomTestInput] = useState('');
  const [activeTab, setActiveTab] = useState('samples'); // 'samples', 'custom', 'submission'
  const [showTestResults, setShowTestResults] = useState(true); // Track visibility
  const editorRef = useRef(null);

  // Initialize boilerplate code when question loads
  useEffect(() => {
    if (question && question.functionSignature) {
      const codeIsEmpty = !code || code.trim().length === 0;
      const codeIsMinimal = code && code.trim().length < 50;
      
      if (codeIsEmpty || (codeIsMinimal && !code.includes(question.functionSignature))) {
        // Load boilerplate for new question
        onCodeChange(question.functionSignature);
      }
    }
  }, [question?.id]);

  if (!question) {
    return <div className="question-container">Loading coding question...</div>;
  }

  return (
    <div className="coding-container">
      {/* Left Panel - Question */}
      <div className="coding-question-panel">
        <h2 style={{ fontSize: '18px', marginBottom: '10px', color: '#333' }}>
          {question.title}
        </h2>

        <div style={{ marginBottom: '15px', fontSize: '13px', color: '#666' }}>
          <strong>Difficulty:</strong> {question.difficulty}
        </div>

        <div>
          <strong style={{ fontSize: '14px', display: 'block', marginBottom: '8px' }}>
            Description:
          </strong>
          <p style={{ fontSize: '13px', lineHeight: '1.6', color: '#555', marginBottom: '15px' }}>
            {question.description}
          </p>

          <strong style={{ fontSize: '14px', display: 'block', marginBottom: '8px' }}>
            Function Signature:
          </strong>
          <pre
            style={{
              backgroundColor: '#f5f5f5',
              padding: '10px',
              borderRadius: '4px',
              overflow: 'auto',
              fontSize: '12px',
              marginBottom: '15px',
            }}
          >
            {question.functionSignature}
          </pre>

          <div style={{ marginBottom: '10px' }}>
            <button
              onClick={() => setSampleTestsExpanded(!sampleTestsExpanded)}
              style={{
                background: 'none',
                border: 'none',
                color: '#2196f3',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: '600',
                padding: 0,
              }}
            >
              {sampleTestsExpanded ? '▼' : '▶'} Sample Test Cases (
              {question.sampleTestcases.length}/3 visible)
            </button>
          </div>

          {sampleTestsExpanded && (
            <div style={{ fontSize: '12px' }}>
              {question.sampleTestcases.map((tc, idx) => (
                <div
                  key={idx}
                  style={{
                    backgroundColor: '#f9f9f9',
                    padding: '10px',
                    marginBottom: '8px',
                    borderRadius: '4px',
                    border: '1px solid #e0e0e0',
                  }}
                >
                  <strong>Test Case {idx + 1}:</strong>
                  <div style={{ marginTop: '5px', color: '#555' }}>
                    <strong>Input:</strong> {tc.input}
                  </div>
                  <div style={{ color: '#555' }}>
                    <strong>Output:</strong> {tc.output}
                  </div>
                  {tc.explanation && (
                    <div style={{ color: '#666', fontStyle: 'italic', marginTop: '5px' }}>
                      <strong>Explanation:</strong> {tc.explanation}
                    </div>
                  )}
                </div>
              ))}
              <div style={{ fontSize: '11px', color: '#999', marginTop: '8px' }}>
                ℹ️ {question.allTestcases.length - question.sampleTestcases.length} hidden test
                cases
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right Panel - Editor */}
      <div className="coding-editor-panel">
        {/* Java Language Badge */}
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '10px' }}>
          <label style={{ fontSize: '14px', fontWeight: '600' }}>Language:</label>
          <span style={{
            padding: '6px 12px',
            borderRadius: '4px',
            backgroundColor: '#ff6b6b',
            color: 'white',
            fontSize: '14px',
            fontWeight: '600',
            minWidth: '80px',
            textAlign: 'center',
          }}>
            Java
          </span>
        </div>

        {/* Monaco Editor with Java Support */}
        <div className="editor-wrapper">
          <Editor
            height="100%"
            language="java"
            value={code}
            onChange={onCodeChange}
            theme="vs-dark"
            options={{
              minimap: { enabled: true, scale: 1, showSlider: 'always' },
              lineNumbers: 'on',
              scrollBeyondLastLine: false,
              automaticLayout: true,
              wordWrap: 'on',
              formatOnPaste: true,
              formatOnType: true,
              fontSize: 14,
              fontFamily: 'Consolas, "Courier New", monospace',
              fontLigatures: true,
              readOnly: isSubmitted,
              bracketPairColorization: { enabled: true },
              guides: { bracketPairs: true },
              tabSize: 4,
              insertSpaces: true,
              suggestOnTriggerCharacters: true,
              quickSuggestions: {
                other: true,
                comments: false,
                strings: false,
              },
            }}
            onMount={(editor) => {
              editorRef.current = editor;
              // Format code on mount
              editor.getAction('editor.action.formatDocument')?.run();
            }}
          />
          {isSubmitted && (
            <div
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                backgroundColor: 'rgba(0, 0, 0, 0.7)',
                color: 'white',
                padding: '20px',
                borderRadius: '8px',
                textAlign: 'center',
                pointerEvents: 'none',
                zIndex: 10,
              }}
            >
              <div style={{ fontSize: '16px', fontWeight: '600' }}>✓ Solution Submitted</div>
              <div style={{ fontSize: '12px', marginTop: '8px' }}>Results are shown below</div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="coding-buttons">
          <button
            className="btn-test"
            onClick={onTest}
            disabled={isRunning || isRunningHidden || isSubmitted || isCompilingCode}
            style={{ opacity: isRunning || isRunningHidden || isSubmitted || isCompilingCode ? 0.7 : 1 }}
          >
            {isRunning ? '⏳ Running...' : '▶ Run Tests'}
          </button>
          <button
            className="btn-test"
            onClick={() => onRunCustomTest && onRunCustomTest(customTestInput)}
            disabled={isRunning || isRunningHidden || isSubmitted || isCompilingCode || !customTestInput.trim()}
            style={{ opacity: isRunning || isRunningHidden || isSubmitted || isCompilingCode || !customTestInput.trim() ? 0.7 : 1 }}
            title="Execute code with custom input"
          >
            {isCompilingCode ? '⏳ Compiling...' : '⚙️ Custom Test'}
          </button>
          <button
            className="btn-test"
            onClick={onRunHidden}
            disabled={isRunning || isRunningHidden || isSubmitted || isCompilingCode}
            style={{ opacity: isRunning || isRunningHidden || isSubmitted || isCompilingCode ? 0.7 : 1 }}
            title="Test code against all hidden testcases"
          >
            {isRunningHidden ? '⏳ Testing Hidden...' : '🔒 Hidden Tests'}
          </button>
          <button
            className="btn-clear"
            onClick={() => onCodeChange(question.functionSignature)}
            disabled={isSubmitted}
            style={{ opacity: isSubmitted ? 0.7 : 1 }}
            title="Clear code and reset to function signature"
          >
            🗑️ Clear Code
          </button>
          {isLastQuestion && (
            <button
              className="btn-submit"
              onClick={onSubmit}
              disabled={isRunning || isRunningHidden || isSubmitted || isCompilingCode}
              style={{ opacity: isRunning || isRunningHidden || isSubmitted || isCompilingCode ? 0.7 : 1 }}
            >
              {isSubmitted ? '✓ Submitted' : '✓ Submit'}
            </button>
          )}
        </div>

        {/* Code Execution Tabs */}
        <div className="execution-tabs">
          <button 
            className={`tab-button ${activeTab === 'samples' ? 'active' : ''}`}
            onClick={() => setActiveTab('samples')}
          >
            Sample Tests
          </button>
          <button 
            className={`tab-button ${activeTab === 'custom' ? 'active' : ''}`}
            onClick={() => setActiveTab('custom')}
          >
            Custom Test
          </button>
          {hiddenTestResults && (
            <button 
              className={`tab-button ${activeTab === 'submission' ? 'active' : ''}`}
              onClick={() => setActiveTab('submission')}
            >
              Submission
            </button>
          )}
        </div>

        {/* Custom Test Input Panel */}
        {activeTab === 'custom' && (
          <div className="custom-test-panel">
            <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
              <div style={{ flex: 1 }}>
                <label style={{ fontSize: '12px', fontWeight: '600', color: '#333', display: 'block', marginBottom: '5px' }}>
                  Input:
                </label>
                <textarea
                  value={customTestInput}
                  onChange={(e) => setCustomTestInput(e.target.value)}
                  placeholder={
                    question?.title?.toLowerCase().includes('two sum')
                      ? 'Example: [2,7,11,15], 9'
                      : question?.title?.toLowerCase().includes('reverse')
                      ? 'Example: ["h","e","l","l","o"]'
                      : 'Enter custom input (format: input parameters as shown in samples)'
                  }
                  style={{
                    width: '100%',
                    height: '80px',
                    padding: '8px',
                    border: '1px solid #e0e0e0',
                    borderRadius: '4px',
                    fontFamily: 'Consolas, "Courier New", monospace',
                    fontSize: '12px',
                    resize: 'vertical',
                  }}
                  disabled={isSubmitted}
                />
              </div>
            </div>

            {/* Console Output */}
            {customTestResults && (
              <div className="console-output">
                <div className="console-header">
                  Output {customTestResults.passed ? '✓' : '✗'}
                </div>
                <div className={`console-body ${customTestResults.passed ? 'success' : 'error'}`}>
                  {customTestResults.executionTime && (
                    <div style={{ fontSize: '11px', color: '#999', marginBottom: '8px' }}>
                      ⏱️ {customTestResults.executionTime} | 💾 {customTestResults.memoryUsed}
                    </div>
                  )}
                  {customTestResults.compileError ? (
                    <div style={{ color: '#d32f2f', fontSize: '12px', fontFamily: 'monospace' }}>
                      <strong>Compilation Error:</strong>
                      <pre style={{ marginTop: '5px', whiteSpace: 'pre-wrap' }}>
                        {customTestResults.compileError}
                      </pre>
                    </div>
                  ) : (
                    <>
                      <div style={{ marginBottom: '8px' }}>
                        <strong style={{ fontSize: '12px' }}>Output:</strong>
                        <pre
                          style={{
                            backgroundColor: '#f5f5f5',
                            padding: '8px',
                            borderRadius: '3px',
                            fontSize: '12px',
                            marginTop: '4px',
                            color: '#333',
                            whiteSpace: 'pre-wrap',
                            wordWrap: 'break-word',
                            maxHeight: '150px',
                            overflow: 'auto',
                          }}
                        >
                          {customTestResults.output || 'No output'}
                        </pre>
                      </div>
                      {customTestResults.expectedOutput && (
                        <div>
                          <strong style={{ fontSize: '12px' }}>Expected:</strong>
                          <pre
                            style={{
                              backgroundColor: '#f5f5f5',
                              padding: '8px',
                              borderRadius: '3px',
                              fontSize: '12px',
                              marginTop: '4px',
                              color: '#333',
                              whiteSpace: 'pre-wrap',
                              wordWrap: 'break-word',
                            }}
                          >
                            {customTestResults.expectedOutput}
                          </pre>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab Content - Sample Tests */}
        {activeTab === 'samples' && testResults && testResults.length > 0 && showTestResults && (
          <div className="testcase-panel" style={{ position: 'relative' }}>
            <div className="testcase-header">
              Submission Results - {testResults.filter((r) => r.passed).length}/
              {testResults.length} Passed
            </div>
            {testResults.map((result, idx) => (
              <div
                key={idx}
                className={`testcase-item ${
                  result.passed ? 'passed' : result.running ? 'running' : 'failed'
                } ${result.isHidden ? 'hidden-testcase' : ''}`}
              >
                <div style={{ fontWeight: '600', marginBottom: '4px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span>
                    {result.passed ? '✓' : '✗'} Test Case {result.testcaseNumber}
                    {result.isHidden && <span style={{ fontSize: '11px', color: '#666', marginLeft: '8px' }}>(Hidden)</span>}
                  </span>
                  {result.isHidden && (
                    <span style={{ fontSize: '12px', color: '#999', fontWeight: 'normal' }}>
                      🔒 Hidden
                    </span>
                  )}
                </div>
                
                {result.error && (
                  <div style={{ marginBottom: '8px', padding: '8px', backgroundColor: '#ffebee', borderLeft: '3px solid #d32f2f', borderRadius: '2px' }}>
                    <div style={{ fontSize: '12px', color: '#c62828', fontWeight: '500' }}>
                      ⚠️ {result.error}
                    </div>
                  </div>
                )}
                
                {!result.isHidden ? (
                  <>
                    {result.input && (
                      <div style={{ marginBottom: '2px', fontSize: '12px', color: '#555' }}>
                        <strong>Input:</strong> {result.input}
                      </div>
                    )}
                    {result.output && (
                      <div style={{ marginBottom: '2px', fontSize: '12px', color: '#555' }}>
                        <strong>Your Output:</strong> <span style={{ fontFamily: 'monospace', backgroundColor: '#f5f5f5', padding: '2px 6px', borderRadius: '3px' }}>{result.output}</span>
                      </div>
                    )}
                    {result.expectedOutput && (
                      <div style={{ marginBottom: '2px', fontSize: '12px', color: '#555' }}>
                        <strong>Expected:</strong> <span style={{ fontFamily: 'monospace', backgroundColor: '#f5f5f5', padding: '2px 6px', borderRadius: '3px' }}>{result.expectedOutput}</span>
                      </div>
                    )}
                    {result.executionTime && (
                      <div style={{ fontSize: '11px', color: '#666' }}>
                        Time: {result.executionTime} | Memory: {result.memoryUsed}
                      </div>
                    )}
                  </>
                ) : (
                  <div style={{ fontSize: '12px', color: '#999', fontStyle: 'italic', padding: '8px' }}>
                    Hidden testcase details are not visible
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Tab Content - Submission Results */}
        {activeTab === 'submission' && hiddenTestResults && hiddenTestResults.results && hiddenTestResults.results.length > 0 && showTestResults && (
          <div className="testcase-panel" style={{ position: 'relative' }}>
            <div className="testcase-header" style={{ color: '#d32f2f' }}>
              🔒 Hidden Testcase Results - {hiddenTestResults.passedCount}/{hiddenTestResults.totalCount} Passed
            </div>
            {hiddenTestResults.results.map((result, idx) => (
              <div
                key={`hidden-${idx}`}
                className={`testcase-item ${result.passed ? 'passed' : 'failed'}`}
              >
                <div style={{ fontWeight: '600', marginBottom: '4px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span>
                    {result.passed ? '✓' : '✗'} Hidden Test Case {result.testcaseNumber}
                  </span>
                  <span style={{ fontSize: '11px', color: '#999', fontWeight: 'normal' }}>
                    Status: {result.passed ? 'Passed' : 'Failed'}
                  </span>
                </div>
                {result.error && (
                  <div style={{ marginBottom: '8px', padding: '8px', backgroundColor: '#ffebee', borderLeft: '3px solid #d32f2f', borderRadius: '2px' }}>
                    <div style={{ fontSize: '12px', color: '#c62828', fontWeight: '500' }}>
                      ⚠️ {result.error}
                    </div>
                  </div>
                )}
                <div style={{ marginBottom: '2px', fontSize: '12px', color: '#555' }}>
                  <strong>Input:</strong> {result.input}
                </div>
                <div style={{ marginBottom: '2px', fontSize: '12px', color: '#555' }}>
                  <strong>Your Output:</strong> <span style={{ fontFamily: 'monospace', backgroundColor: '#f5f5f5', padding: '2px 6px', borderRadius: '3px' }}>{result.output}</span>
                </div>
                <div style={{ marginBottom: '2px', fontSize: '12px', color: '#555' }}>
                  <strong>Expected:</strong> <span style={{ fontFamily: 'monospace', backgroundColor: '#f5f5f5', padding: '2px 6px', borderRadius: '3px' }}>{result.expectedOutput}</span>
                </div>
                <div style={{ fontSize: '11px', color: '#666' }}>
                  Time: {result.executionTime} | Memory: {result.memoryUsed}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CodingQuestion;
