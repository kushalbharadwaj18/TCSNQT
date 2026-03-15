// TCS NQT Exam Data Structure
export const EXAM_SECTIONS = [
  {
    id: 1,
    name: 'Quantitative Aptitude',
    duration: 25 * 60, // 25 minutes in seconds
    questionCount: 20,
    order: 0,
    cutoff: 10, // 50% of 20
  },
  {
    id: 2,
    name: 'Logical Reasoning',
    duration: 25 * 60,
    questionCount: 20,
    order: 1,
    cutoff: 10,
  },
  {
    id: 3,
    name: 'Verbal Ability',
    duration: 20 * 60,
    questionCount: 15,
    order: 2,
    cutoff: 8, // 50% of 15
  },
  {
    id: 4,
    name: 'Advanced Aptitude',
    duration: 25 * 60,
    questionCount: 15,
    order: 3,
    cutoff: 8,
  },
  // {
  //   id: 5,
  //   name: 'Coding',
  //   duration: 90 * 60,
  //   questionCount: 2,
  //   order: 4,
  //   isCoding: true,
  //   cutoff: 20, // 20 out of 40 testcases
  // },
];

// Sample Quantitative Aptitude Questions
export const quantitativeAptitude = [
  {
    id: 1,
    question: 'What is the sum of LCM and HCF of 5/18, 35/9, 15/63?',
    options: ['1475/252', '1475/126', '625/252', '625/126'],
    correctAnswer: 1,
    sectionId: 1,
  },
  {
    id: 2,
    question: 'The reciprocal of a fraction is greater than itself by 21/240. Find the difference between the possible values of the fraction.',
    options: ['1/15', '1/16', '1/240', '1/256'],
    correctAnswer: 2,
    sectionId: 1,
  },
  {
    id: 3,
    question: 'A person invested 2/3 of his capital at 6%, 1/5 at 10%, and the rest at 15%. If his income is ₹3600, find the capital.',
    options: ['₹5000', '₹2500', '₹7500', '₹45000'],
    correctAnswer: 3,
    sectionId: 1,
  },
  {
    id: 4,
    question: 'If 8^(x+1) + 8^(1-x) = 20, find x.',
    options: ['1/4, -1/4', '1/2, -1/2', '1/3, -1/3', '1/5, -1/5'],
    correctAnswer: 2,
    sectionId: 1,
  },
  {
    id: 5,
    question: 'If the average of 11 numbers is taken, what percentage is it of half of the sum of those numbers?',
    options: ['55%', '18.18%', '182.82%', '550%'],
    correctAnswer: 1,
    sectionId: 1,
  },
  {
    id: 6,
    question: 'Out of nine persons, eight spent ₹30 on meals and the ninth spent ₹30 more than the average. Find the total spent.',
    options: ['₹283.75', '₹303.75', '₹273.75', '₹293.75'],
    correctAnswer: 1,
    sectionId: 1,
  },
  {
    id: 7,
    question: 'Find the smallest number between 300 and 400 which leaves remainder 1, 2, 3, 4, 5 when divided by 2, 3, 4, 5, 6 respectively.',
    options: ['349', '329', '339', '359'],
    correctAnswer: 3,
    sectionId: 1,
  },
  {
    id: 8,
    question: 'Find the average of all semiprimes between 20 and 40.',
    options: ['30', '32', '31', '28'],
    correctAnswer: 0,
    sectionId: 1,
  },
  {
    id: 9,
    question: 'The ratio of boys to girls in a class is 8:7. Boys\' average weight is 20% less than girls. Total class weight = 3417 kg. Find difference between total weights.',
    options: ['143', '173', '163', '153'],
    correctAnswer: 3,
    sectionId: 1,
  },
  {
    id: 10,
    question: 'If a sum yields ₹482 more interest when compounded half-yearly instead of yearly at 20% for 2 years, find the principal.',
    options: ['₹30000', '₹20000', '₹40000', '₹15000'],
    correctAnswer: 1,
    sectionId: 1,
  },
  {
    id: 11,
    question: 'The average age of Raghu and Bagha is 60 years, which is 15 more than the average of Bagha and Tanmay. The average age of Raghu and Tanmay is 65. Find Daya\'s age if Daya is 12.5% older than Bagha.',
    options: ['45', '50', '55', '60'],
    correctAnswer: 0,
    sectionId: 1,
  },
  {
    id: 12,
    question: 'The first number is twice the second and one-third the third. If average of all three numbers is 72, find average of second and third.',
    options: ['60', '84', '96', '72'],
    correctAnswer: 1,
    sectionId: 1,
  },
  {
    id: 13,
    question: 'A sum amounts to ₹1770 in 3 years and ₹2130 in 7 years at simple interest. Find principal.',
    options: ['₹1600', '₹1480', '₹1740', '₹1500'],
    correctAnswer: 3,
    sectionId: 1,
  },
  {
    id: 14,
    question: 'A father and daughter age ratio is 5:2. After 8 years ratio becomes 7:4. Find daughter\'s age after 8 years.',
    options: ['16', '18', '24', '20'],
    correctAnswer: 0,
    sectionId: 1,
  },
  {
    id: 15,
    question: '12 women and 5 men complete work in 9 days. 1 man alone completes in 81 days. Find time for 1 woman.',
    options: ['324 days', '243 days', '234 days', '223 days'],
    correctAnswer: 1,
    sectionId: 1,
  },
  {
    id: 16,
    question: 'Find interest if ₹800 invested at SI for 3 years with rates 6%, 8%, 10%.',
    options: ['₹195', '₹192', '₹188', '₹185'],
    correctAnswer: 1,
    sectionId: 1,
  },
  {
    id: 17,
    question: 'Marks recorded as 56 instead of 65 among 50 students. Find decrease in average.',
    options: ['0.2', '0.3', '0.18', '0.25'],
    correctAnswer: 3,
    sectionId: 1,
  },
  {
    id: 18,
    question: 'A student scored 38/80 in theory. Practical is 50% of theory marks. Minimum overall 60% required. Find practical marks needed.',
    options: ['28', '27', '34', '30'],
    correctAnswer: 2,
    sectionId: 1,
  },
  {
    id: 19,
    question: 'Maximum times 8/9 can be subtracted from 8 so remainder ≥3.',
    options: ['7', '5', '4', '6'],
    correctAnswer: 1,
    sectionId: 1,
  },
  {
    id: 20,
    question: 'Average speed if car goes 120 km/h and returns 80 km/h.',
    options: ['96 km/h', '100 km/h', '90 km/h', '92 km/h'],
    correctAnswer: 0,
    sectionId: 1,
  },
];

// Sample Logical Reasoning Questions
export const logicalReasoning = [
  {
    id: 21,
    question: 'Eight girls X, Y, Z, A, C, T, S and K are sitting around a circular table facing the center. X is sitting second to the left of Z and third to the right of Y. T and C are immediate neighbours of each other and one of them is an immediate neighbour of X. A is sitting second to the right of S. K is sitting second to the left of T. Which girl is sitting between Y and A?',
    options: ['X', 'K', 'S', 'T'],
    correctAnswer: 1,
    sectionId: 2,
  },
  {
    id: 22,
    question: 'Five friends participated in a race. Ajmal finished before Lachkam but behind Sultan. Akmal finished before Sohil but behind Munna. Based on the given information, who placed after Sultan?',
    options: ['Ajmal', 'Lachkam', 'Sohil', 'Cannot be determined'],
    correctAnswer: 3,
    sectionId: 2,
  },
  {
    id: 23,
    question: 'In a coded family relationship system: A + B means A is mother of B, A - B means A is brother of B, A × B means A is sister of B, A ÷ B means A is father of B. Given: N & T * G + Q / L - V & P. What is the relationship of N with P?',
    options: ['Maternal Uncle', 'Father-in-law', 'Paternal Uncle', 'Brother-in-law'],
    correctAnswer: 0,
    sectionId: 2,
  },
  {
    id: 24,
    question: 'A word is given along with letter clusters derived from it. One cluster does not follow the pattern. Original word: MACKINTOSH. Letter clusters: MACKINTOSH, HSOTNIKM, MKNTOSH, SOTNM, NTOS, TS. Identify the odd letter cluster.',
    options: ['TS', 'MKNTOSH', 'SOTNM', 'NTOS'],
    correctAnswer: 1,
    sectionId: 2,
  },
  {
    id: 25,
    question: 'A set of letter groups is given: CRU, GPQ, KNN, OLI, SJE. Each group follows a certain pattern except one. Find the odd one out.',
    options: ['CRU', 'GPQ', 'KNN', 'OLI'],
    correctAnswer: 2,
    sectionId: 2,
  },
  {
    id: 26,
    question: 'In a certain code language, JAVA → JVAA. Following the same pattern, what is the code for MAWAA?',
    options: ['MWAAA', 'MAWAA', 'MWAWA', 'MWAAV'],
    correctAnswer: 0,
    sectionId: 2,
  },
  {
    id: 27,
    question: 'In a certain coding system: SUM → NLVTTR, LATE → FDUSZMK. Using the same coding pattern, determine the code for ROAST.',
    options: ['SQPMBZTRUS', 'UTBPSSRZNQ', 'USTRBZPNSQ', 'ZPNSQUSTRB'],
    correctAnswer: 2,
    sectionId: 2,
  },
  {
    id: 28,
    question: 'Six girls K, Q, M, P, R and S are sitting around a circular table facing the centre. P sits second to the right of Q. R sits immediately left of P. M sits opposite Q. S sits between M and R. Which girl sits to the immediate right of R?',
    options: ['K', 'Q', 'M', 'P'],
    correctAnswer: 0,
    sectionId: 2,
  },
  {
    id: 29,
    question: 'Five persons 1, 2, 3, 4 and 6 have different ages. Age of 2 is twice that of 1 but half that of 6. Age of 3 is half that of 1 but double that of 4. Arrange their ages in descending order.',
    options: ['62134', '61234', '63124', '61243'],
    correctAnswer: 0,
    sectionId: 2,
  },
  {
    id: 30,
    question: 'Seven people A, B, C, D, E, F and G are travelling in a car. Among them, three are professors. A sits next to E. G sits behind F. One professor sits in the front seat. E is a professor. Which combination represents the three professors?',
    options: ['AEG', 'EFG', 'Data inadequate', 'AEG or EFG'],
    correctAnswer: 3,
    sectionId: 2,
  },
  {
    id: 31,
    question: 'Identify the number which does not follow the pattern in the series: 3, 9, 27, 81, 240',
    options: ['3', '27', '81', '240'],
    correctAnswer: 3,
    sectionId: 2,
  },
  {
    id: 32,
    question: 'Find the next number in the series: 2, 6, 7, 21, 22, ?',
    options: ['44', '66', '88', '110'],
    correctAnswer: 1,
    sectionId: 2,
  },
  {
    id: 33,
    question: 'In a certain code language, CAT → DBU. Using the same pattern, find the code for DOG.',
    options: ['EPH', 'DPG', 'EQH', 'FPI'],
    correctAnswer: 0,
    sectionId: 2,
  },
  {
    id: 34,
    question: 'When a number is placed in front of a mirror, its image appears reversed. Find the mirror image of the number 3125.',
    options: ['2135', '5213', '3152', '2315'],
    correctAnswer: 1,
    sectionId: 2,
  },
  {
    id: 35,
    question: 'Identify the odd word among the following: Apple, Banana, Mango, Potato',
    options: ['Apple', 'Banana', 'Mango', 'Potato'],
    correctAnswer: 3,
    sectionId: 2,
  },
  {
    id: 36,
    question: 'Find the next letter in the series: A, C, F, J, O, ?',
    options: ['S', 'T', 'U', 'V'],
    correctAnswer: 2,
    sectionId: 2,
  },
  {
    id: 37,
    question: 'Complete the analogy: Hand : Glove :: Foot : ?',
    options: ['Boot', 'Shoe', 'Sock', 'Slipper'],
    correctAnswer: 1,
    sectionId: 2,
  },
  {
    id: 38,
    question: 'A is the sister of B. B is the brother of C. What is the relation of A with C?',
    options: ['Sister', 'Brother', 'Cousin', 'Aunt'],
    correctAnswer: 0,
    sectionId: 2,
  },
  {
    id: 39,
    question: 'Find the next number in the sequence: 1, 4, 9, 16, ?',
    options: ['20', '24', '25', '30'],
    correctAnswer: 2,
    sectionId: 2,
  },
  {
    id: 40,
    question: 'A person is facing West. He turns 90° clockwise. Which direction is he facing now?',
    options: ['North', 'South', 'East', 'West'],
    correctAnswer: 0,
    sectionId: 2,
  },
];

// Sample Verbal Ability Questions
export const verbalAbility = [
  {
    id: 41,
    question: 'Choose the word that is closest in meaning (synonym) to "Abundant."',
    options: ['Scarce', 'Plenty', 'Rare', 'Limited'],
    correctAnswer: 1,
    sectionId: 3,
  },
  {
    id: 42,
    question: 'Choose the word that is opposite in meaning (antonym) to "Fragile."',
    options: ['Weak', 'Strong', 'Delicate', 'Breakable'],
    correctAnswer: 1,
    sectionId: 3,
  },
  {
    id: 43,
    question: 'Identify the grammatically correct sentence.',
    options: ['She do her work daily', 'She does her work daily', 'She done her work daily', 'She doing work daily'],
    correctAnswer: 1,
    sectionId: 3,
  },
  {
    id: 44,
    question: 'Fill in the blank with the correct preposition. He insisted ___ paying the bill.',
    options: ['on', 'in', 'for', 'with'],
    correctAnswer: 0,
    sectionId: 3,
  },
  {
    id: 45,
    question: 'Choose the correct spelling of the given word.',
    options: ['Accomodation', 'Accommodation', 'Acommodation', 'Accommdation'],
    correctAnswer: 1,
    sectionId: 3,
  },
  {
    id: 46,
    question: 'Choose the correct meaning of the idiom: "Hit the nail on the head."',
    options: ['Do something violent', 'Exactly correct', 'Make a mistake', 'Work hard'],
    correctAnswer: 1,
    sectionId: 3,
  },
  {
    id: 47,
    question: 'Select the correct passive voice of the sentence: "Ravi wrote a letter."',
    options: ['Ravi was written a letter', 'A letter was written by Ravi', 'A letter was written to Ravi', 'Ravi is writing a letter'],
    correctAnswer: 1,
    sectionId: 3,
  },
  {
    id: 48,
    question: 'Choose the correct preposition to complete the sentence. She is fond ___ music.',
    options: ['in', 'on', 'of', 'with'],
    correctAnswer: 2,
    sectionId: 3,
  },
  {
    id: 49,
    question: 'Choose the synonym of the word "Rapid."',
    options: ['Slow', 'Fast', 'Quick', 'Steady'],
    correctAnswer: 1,
    sectionId: 3,
  },
  {
    id: 50,
    question: 'Choose the antonym of the word "Expand."',
    options: ['Grow', 'Contract', 'Enlarge', 'Stretch'],
    correctAnswer: 1,
    sectionId: 3,
  },
  {
    id: 51,
    question: 'Choose the correct meaning of the idiom: "Break the ice."',
    options: ['Actually break ice', 'Get angry', 'Start conversation', 'Walk on ice'],
    correctAnswer: 2,
    sectionId: 3,
  },
  {
    id: 52,
    question: 'Fill in the blank with the correct preposition. He is good ___ mathematics.',
    options: ['in', 'on', 'at', 'with'],
    correctAnswer: 2,
    sectionId: 3,
  },
  {
    id: 53,
    question: 'Choose the grammatically correct sentence.',
    options: ['Neither Ram nor Shyam are present', 'Either Ram or Shyam are present', 'Neither Ram nor Shyam is present', 'Both A and B'],
    correctAnswer: 2,
    sectionId: 3,
  },
  {
    id: 54,
    question: 'Choose the synonym of the word "Essential."',
    options: ['Optional', 'Necessary', 'Extra', 'Minor'],
    correctAnswer: 1,
    sectionId: 3,
  },
  {
    id: 55,
    question: 'Choose the antonym of the word "Optimistic."',
    options: ['Hopeful', 'Positive', 'Pessimistic', 'Realistic'],
    correctAnswer: 2,
    sectionId: 3,
  },
];

// Sample Advanced Aptitude Questions
export const advancedAptitude = [
  {
    id: 56,
    question: 'If x + 1/x = 3, find the value of x² + 1/x².',
    options: ['5', '7', '8', '9'],
    correctAnswer: 1,
    sectionId: 4,
  },
  {
    id: 57,
    question: 'Solve the following system of linear equations and find the value of x: 2x + 3y = 13 and x + y = 5.',
    options: ['1', '2', '3', '4'],
    correctAnswer: 1,
    sectionId: 4,
  },
  {
    id: 58,
    question: 'A fair coin is tossed two times. Find the probability of getting heads both times.',
    options: ['1/2', '1/3', '1/4', '3/4'],
    correctAnswer: 2,
    sectionId: 4,
  },
  {
    id: 59,
    question: 'Find the Least Common Multiple (LCM) of the numbers 12, 18, and 24.',
    options: ['48', '60', '72', '84'],
    correctAnswer: 2,
    sectionId: 4,
  },
  {
    id: 60,
    question: 'Find the next number in the following series: 1, 4, 9, 16, ?',
    options: ['20', '24', '25', '30'],
    correctAnswer: 2,
    sectionId: 4,
  },
  {
    id: 61,
    question: 'Evaluate the logarithmic expression: log₁₀(1000)',
    options: ['1', '2', '3', '4'],
    correctAnswer: 2,
    sectionId: 4,
  },
  {
    id: 62,
    question: 'Find the number of permutations of 4 objects taken 4 at a time (4P4).',
    options: ['12', '20', '24', '36'],
    correctAnswer: 2,
    sectionId: 4,
  },
  {
    id: 63,
    question: 'Find the value of the combination 5C2.',
    options: ['5', '8', '10', '15'],
    correctAnswer: 2,
    sectionId: 4,
  },
  {
    id: 64,
    question: 'A fair six-sided dice is rolled once. What is the probability of getting an even number?',
    options: ['1/3', '1/2', '2/3', '3/4'],
    correctAnswer: 1,
    sectionId: 4,
  },
  {
    id: 65,
    question: 'Find the derivative of the function f(x) = x² with respect to x.',
    options: ['x', '2x', 'x/2', '3x'],
    correctAnswer: 1,
    sectionId: 4,
  },
  {
    id: 66,
    question: 'Find the integral of the function ∫1 dx.',
    options: ['0', 'x', 'x + C', '1 + C'],
    correctAnswer: 2,
    sectionId: 4,
  },
  {
    id: 67,
    question: 'Find the determinant of the matrix |1 2| |3 4|',
    options: ['2', '-2', '5', '10'],
    correctAnswer: 1,
    sectionId: 4,
  },
  {
    id: 68,
    question: 'Convert the decimal number 10 into binary number system.',
    options: ['1000', '1001', '1010', '1011'],
    correctAnswer: 2,
    sectionId: 4,
  },
  {
    id: 69,
    question: 'Solve the exponential equation 2^x = 16. Find the value of x.',
    options: ['2', '3', '4', '5'],
    correctAnswer: 2,
    sectionId: 4,
  },
  {
    id: 70,
    question: 'Which of the following statements about standard deviation is correct?',
    options: ['It can be negative', 'It is always non-negative', 'It can be zero', 'Both B and C'],
    correctAnswer: 3,
    sectionId: 4,
  },
];

// Sample Coding Questions
export const codingQuestions = [
  {
    id: 71,
    questionNumber: 1,
    title: 'Two Sum',
    description: 'Given an array of integers nums and an integer target, return the indices of the two numbers that add up to the target. You may assume that each input has exactly one solution, and you may not use the same element twice.',
    difficulty: 'Medium',
    functionSignature: 'public class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        // Your code here\n        return new int[]{};\n    }\n}',
    sampleTestcases: [
      {
        input: 'nums = [2,7,11,15], target = 9',
        output: '[0,1]',
        explanation: 'nums[0] + nums[1] == 9, so we return [0, 1].',
      },
      {
        input: 'nums = [3,2,4], target = 6',
        output: '[1,2]',
        explanation: 'nums[1] + nums[2] == 6, so we return [1, 2].',
      },
      {
        input: 'nums = [3,3], target = 6',
        output: '[0,1]',
        explanation: 'nums[0] + nums[1] == 6, so we return [0, 1].',
      },
    ],
    allTestcases: [
      { input: '[2,7,11,15], 9', output: '[0,1]' },
      { input: '[3,2,4], 6', output: '[1,2]' },
      { input: '[3,3], 6', output: '[0,1]' },
      { input: '[2,3,3], 6', output: '[1,2]' },
      { input: '[2,5,5,11], 10', output: '[1,2]' },
      { input: '[1,2,3,4,5], 9', output: '[3,4]' },
      { input: '[10,20,30], 50', output: '[1,2]' },
      { input: '[1,1,1,1], 2', output: '[0,1]' },
      { input: '[0,0], 0', output: '[0,1]' },
      { input: '[-1,0,-3,4], 0', output: '[1,3]' },
      { input: '[1000000,1], 1000001', output: '[0,1]' },
      { input: '[2,7,11,15,3], 9', output: '[0,1]' },
      { input: '[1,2,3,4,5,6,7], 13', output: '[6,6]' },
      { input: '[1,3,4,2], 6', output: '[1,3]' },
      { input: '[3,3,3,3], 6', output: '[0,1]' },
      { input: '[100,200,300,400,500], 900', output: '[3,4]' },
      { input: '[-10,-5,0,5,10], 0', output: '[1,3]' },
      { input: '[1,2,3,4,5,6,7,8,9,10], 19', output: '[8,9]' },
      { input: '[7,2,11,15], 9', output: '[1,2]' },
      { input: '[11,7,2,15], 9', output: '[2,1]' },
    ],
    sectionId: 5,
  },
  {
    id: 72,
    questionNumber: 2,
    title: 'Reverse String',
    description: 'Write a function that reverses a string. The input string is given as an array of characters s. You must do this by modifying the input array in-place with O(1) extra memory.',
    difficulty: 'Medium',
    functionSignature: 'public class Solution {\n    public void reverseString(char[] s) {\n        // Your code here\n    }\n}',
    sampleTestcases: [
      {
        input: 's = ["h","e","l","l","o"]',
        output: '["o","l","l","e","h"]',
        explanation: 'The string "hello" reversed is "olleh".',
      },
      {
        input: 's = ["H","a","n","n","a","h"]',
        output: '["h","a","n","n","a","H"]',
        explanation: 'The string "Hannah" reversed is "hannaH".',
      },
      {
        input: 's = ["a"]',
        output: '["a"]',
        explanation: 'Single character string.',
      },
    ],
    allTestcases: [
      { input: '["h","e","l","l","o"]', output: '["o","l","l","e","h"]' },
      { input: '["H","a","n","n","a","h"]', output: '["h","a","n","n","a","H"]' },
      { input: '["a"]', output: '["a"]' },
      { input: '["a","b"]', output: '["b","a"]' },
      { input: '["a","b","c"]', output: '["c","b","a"]' },
      { input: '["0","1","2"]', output: '["2","1","0"]' },
      { input: '["t","e","s","t"]', output: '["t","s","e","t"]' },
      { input: '["A","B","C","D","E"]', output: '["E","D","C","B","A"]' },
      { input: '["1","2","3","4","5"]', output: '["5","4","3","2","1"]' },
      { input: '["a"]', output: '["a"]' },
      { input: '["",""]', output: '["",""]' },
      { input: '["1","2","3","4","5","6","7"]', output: '["7","6","5","4","3","2","1"]' },
      { input: '["!","@","#","$","%"]', output: '["%","$","#","@","!"]' },
      { input: '["a","b","c","d","e","f"]', output: '["f","e","d","c","b","a"]' },
      { input: '["0"]', output: '["0"]' },
      { input: '["x","y"]', output: '["y","x"]' },
      { input: '["m","o","m"]', output: '["m","o","m"]' },
      { input: '["1","2","3","2","1"]', output: '["1","2","3","2","1"]' },
      { input: '["abcd"]', output: '["dcba"]' },
      { input: '["a","b","c","d","e","f","g","h"]', output: '["h","g","f","e","d","c","b","a"]' },
    ],
    sectionId: 5,
  },
];

// Utility function to get random items from array
const getRandomItems = (array, count) => {
  const shuffled = [...array].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, array.length));
};

// Generate random exam sets
export const generateRandomExamSets = (numSets = 3) => {
  const sets = [];
  
  for (let setNum = 1; setNum <= numSets; setNum++) {
    const randomSet = {
      setId: setNum,
      setName: `Exam Set ${setNum}`,
      sections: {
        quantitativeAptitude: getRandomItems(quantitativeAptitude, 10),
        logicalReasoning: getRandomItems(logicalReasoning, 10),
        verbalAbility: getRandomItems(verbalAbility, 8),
        advancedAptitude: getRandomItems(advancedAptitude, 8),
      },
    };
    sets.push(randomSet);
  }
  
  return sets;
};

// Pre-generated random exam sets for quick access
export const randomExamSets = generateRandomExamSets(3);

// Get questions by section and set for easy access
export const getExamSetQuestions = (setId, sectionName) => {
  if (!randomExamSets[setId - 1]) return [];
  return randomExamSets[setId - 1].sections[sectionName] || [];
};

// Default exam state template
export const getDefaultExamState = () => {
  const durations = {};
  EXAM_SECTIONS.forEach((section) => {
    durations[section.id] = section.duration;
  });

  return {
    currentSection: 0,
    currentQuestionIndex: 0,
    sectionStarted: false,
    sectionCompleted: [false, false, false, false, false],
    responses: {
      1: {},
      2: {},
      3: {},
      4: {},
      5: {},
    },
    markedForReview: {
      1: new Set(),
      2: new Set(),
      3: new Set(),
      4: new Set(),
      5: new Set(),
    },
    timeRemaining: durations,
    codingSubmissions: {},
  };
};
