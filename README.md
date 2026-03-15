# TCS NQT Online Exam Application

A comprehensive React-based online exam platform that simulates the TCS National Qualifier Test (NQT) with multiple sections, coding challenges, and real-time assessment.

## Features

### 📚 Exam Sections
1. **Quantitative Aptitude** - 20 questions, 25 minutes
2. **Logical Reasoning** - 20 questions, 25 minutes
3. **Verbal Ability** - 15 questions, 20 minutes
4. **Advanced Aptitude** - 15 questions, 25 minutes
5. **Coding Challenge** - 2 questions, 90 minutes

### ✨ Key Features

- **Independent Section Timers**: Each section has its own countdown timer with visual warnings
- **Question Navigation**: Grid-based question navigator showing status (attempted, marked for review, not attempted)
- **Mark for Review**: Mark questions to revisit later within a section
- **Monaco Editor**: Built-in code editor supporting: JavaScript, Python, Java, C++, C#, Rust
- **Test Case System**: 3 visible sample test cases, 17 hidden test cases per coding question
- **Auto-Save**: Automatic saving to localStorage every 10 seconds
- **Fullscreen Mode**: Enhanced focus with fullscreen capability
- **Results Dashboard**: Comprehensive results with score breakdown and qualification status

### 🎯 Cutoff Criteria

**MCQ Sections**: 50% correct answers in each section
**Coding Section**: 20/40 test cases combined

## Getting Started

```bash
npm install
npm run dev
```

Visit `http://localhost:5173` in your browser.

## Project Structure

src/
├── components/          # React components
├── data/               # Exam questions and configuration
├── utils/              # Storage and utility functions
├── styles/             # CSS styling
└── App.jsx            # Main component

## Technical Stack

- React 19
- Vite
- Monaco Editor
- LocalStorage API
- CSS3

## Browser Support

Chrome, Firefox, Safari, Edge (latest versions recommended)

---

**Built with React + Vite**
