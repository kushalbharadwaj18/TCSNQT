# 🚀 Quick Start Guide - TCS NQT Exam App

## ⚡ Getting Started (60 seconds)

### Step 1: Installation
```bash
cd c:\Users\pc\OneDrive\Desktop\Pictures\Documents\tcs
npm install
npm run dev
```

### Step 2: Open Browser
Visit: **http://localhost:5173**

### Step 3: Read Instructions
Click **"Start Exam"** to begin

---

## 📖 How to Use

### Taking the Exam

1. **Read Instructions**: Understand exam format, time limits, and cutoff criteria
2. **Answer MCQs**: 
   - Click option to select
   - Use "Mark for Review" if unsure
   - Click "Save & Next" to move forward
3. **Write Code** (Coding Section):
   - Select programming language
   - Write code in Monaco editor
   - Click "Test & Run" to test with sample cases
   - Click "Submit" when ready
4. **Submit Section**: Answer all questions and click "Submit Section"
5. **View Results**: See scores after completing all sections

### Navigation

| Action | How |
|--------|-----|
| Next Question | "Save & Next" button |
| Previous Question | "← Previous" button |
| Jump to Question | Click number in right panel |
| Mark for Review | "Mark for Review" button |
| Change Language | Select from dropdown (Coding only) |
| Full Screen | Click "⛶" in header |

### Visual Indicators

| Color | Meaning |
|-------|---------|
| 🟩 Green | Question attempted |
| ⬜ Gray | Question not attempted |
| 🟦 Blue | Marked for review |
| Yellow Timer | 5 minutes remaining |
| 🔴 Red Timer | 1 minute remaining |

---

## ⏱️ Exam Sections & Timing

| Section | Questions | Time | Status |
|---------|-----------|------|--------|
| Quantitative Aptitude | 20 MCQ | 25 min | Questions included |
| Logical Reasoning | 20 MCQ | 25 min | Questions included |
| Verbal Ability | 15 MCQ | 20 min | Questions included |
| Advanced Aptitude | 15 MCQ | 25 min | Questions included |
| Coding | 2 Programs | 90 min | Sample included |

---

## ✅ Passing Criteria

### MCQ Sections (Must get 50% in EACH)
- **Quantitative Aptitude**: ≥10/20 ✓
- **Logical Reasoning**: ≥10/20 ✓
- **Verbal Ability**: ≥8/15 ✓
- **Advanced Aptitude**: ≥8/15 ✓

### Coding Section
- **Combined**: ≥20/40 test cases ✓

### Overall
- ✅ **Qualified**: All sections passed
- ❌ **Not Qualified**: Any section failed

---

## 💾 Auto-Save & Recovery

✓ **Automatic** saving every 10 seconds  
✓ **Resume** interrupted exams  
✓ **Persist** all answers and progress  
✓ **Recover** after page refresh  

> Your progress is safe in browser storage!

---

## 🎯 Tips & Tricks

### Time Management
- ⏱️ Check timer frequently
- ⚠️ Don't spend too long on one question
- 🔖 Mark difficult questions for later review
- ✅ Complete all sections within time limit

### MCQ Section
- 📝 Read question carefully
- 🤔 Consider all options
- 🏷️ Mark for review if uncertain
- ⚡ Move to next if stuck

### Coding Section
- 📋 Understand problem statement
- ⌨️ Write clean, efficient code
- 🧪 Test with provided examples
- 📤 Submit only when confident

### General
- 🖥️ Use fullscreen mode for better focus
- 📊 Check question navigator for overview
- 🔄 Review marked questions at the end
- ⚡ Save progress frequently

---

## 🔧 Troubleshooting

### Application won't start
```bash
npm install
npm run dev
```

### Port 5173 already in use
```bash
npm run dev -- --port 5174
```

### Build errors
```bash
npm install
npm run build
```

### Lost progress
- Check browser localStorage (DevTools → Application → LocalStorage)
- Refresh page to restore last saved state
- Do NOT clear browser history/cache during exam

### Browser issues
- Try different browser (Chrome recommended)
- Clear browser cache
- Disable extensions temporarily
- Use incognito/private mode

---

## 📝 Customizing Questions

### Add New Questions

Edit `src/data/examData.js`:

```javascript
export const quantitativeAptitude = [
  // ... existing questions
  {
    id: 21,
    question: 'Your new question?',
    options: ['Option A', 'Option B', 'Option C', 'Option D'],
    correctAnswer: 0, // Index of correct option (0-3)
    sectionId: 1,
  },
];
```

### Adjust Timer for Section

In `src/data/examData.js`:
```javascript
{
  id: 1,
  name: 'Quantitative Aptitude',
  duration: 30 * 60, // 30 minutes (was 25)
  questionCount: 20,
  order: 0,
  cutoff: 10,
}
```

### Change Cutoff Score

In `src/data/examData.js`:
```javascript
{
  // ...
  cutoff: 12, // 12/20 instead of 10/20
}
```

After editing, the dev server auto-reloads! ♻️

---

## 📊 Results Screen

After completing all sections, you'll see:

- ✅ **Section Scores**: Correct answers vs total
- 📈 **Percentage**: Score as percentage
- 🎯 **Cutoff Status**: Pass/Fail for each section
- 🏆 **Overall Status**: Qualified/Not Qualified
- 🔄 **Retake Option**: Take exam again

### Understanding Results

```
Quantitative Aptitude
Score: 12/20 ✓ PASSED (60%)
Cutoff: 10 questions
```
vs
```
Logical Reasoning  
Score: 8/20 ✗ FAILED (40%)
Cutoff: 10 questions
```

---

## 🎓 Exam Features

✓ MCQ with single answer  
✓ Mark for Review  
✓ Question Navigation  
✓ Independent Timers  
✓ Pagination (1 question/screen)  
✓ Monaco Code Editor  
✓ Multiple Languages (JS, Python, Java, C++, C#, Rust)  
✓ Test Case Display (3 visible + 17 hidden)  
✓ Test & Run buttons  
✓ Full Screen mode  
✓ Auto-Save to LocalStorage  
✓ Results with Pass/Fail  
✓ Qualification Status  

---

## 🔗 Useful Resources

- **Monaco Editor Docs**: https://microsoft.github.io/monaco-editor/
- **React Docs**: https://react.dev/
- **Vite Docs**: https://vite.dev/

---

## 📞 Need Help?

1. Check this guide first
2. Review [README.md](README.md) for more details
3. Check [IMPLEMENTATION_REPORT.md](IMPLEMENTATION_REPORT.md) for technical details
4. Review component comments in `src/components/`

---

## 🎉 You're Ready!

Start the exam and good luck! 

Remember:
- ⏱️ Manage your time wisely
- 📖 Read questions carefully
- 🖊️ Answer confidently
- 🏆 Aim for the cutoff

**Happy Coding!** 🚀

---

**Last Updated**: March 6, 2026  
**Version**: 1.0.0
