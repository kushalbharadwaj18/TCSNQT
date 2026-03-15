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
    question: 'If n is an integer such that 1nn352 is a six-digit number exactly divisible by 24, what is the sum of all possible values of n?',
    options: ['15', '27', '9', '21'],
    correctAnswer: 0,
    sectionId: 1,
  },
  {
    id: 2,
    question: 'A sum of ₹30,000 is invested in a scheme where interest is compounded annually and grows to ₹51,840 in three years. How much interest would accrue in six months if it were compounded quarterly at the same rate?',
    options: ['₹3,024', '₹3,075', '₹3,126', '₹2,975'],
    correctAnswer: 1,
    sectionId: 1,
  },
  {
    id: 3,
    question: 'If (x+10)% of 240 is 60% more than x% of 180, then 15% of (x+20) is what percent less than 25% of x?',
    options: ['16', '15', '15.5', '19'],
    correctAnswer: 0,
    sectionId: 1,
  },
  {
    id: 4,
    question: 'A shopkeeper buys candies at ₹15 a dozen and another variety at ₹12 a dozen. He sells them all at ₹16.50 a dozen, making a total profit of ₹150. How many dozens did he buy in total if he bought an equal quantity of each?',
    options: ['25', '40', '50', '60'],
    correctAnswer: 2,
    sectionId: 1,
  },
  {
    id: 5,
    question: 'The HCF of two numbers is 11 and their LCM is 7700. If one of the numbers is 275, find the other.',
    options: ['308', '440', '279', '318'],
    correctAnswer: 0,
    sectionId: 1,
  },
  {
    id: 6,
    question: 'Brinda and Shanti run in opposite directions on a circular track starting at diametrically opposite points. They first meet after Brinda has run 100m. They next meet after Shanti has run 150m past their first meeting point. What is the track length?',
    options: ['300m', '350m', '400m', '450m'],
    correctAnswer: 1,
    sectionId: 1,
  },
  {
    id: 7,
    question: 'A can complete a job in 15 days and B in 10 days. They started working together, but A left after some days and B finished the remaining work in 5 days. After how many days did A leave?',
    options: ['2 days', '3 days', '4 days', '5 days'],
    correctAnswer: 0,
    sectionId: 1,
  },
  {
    id: 8,
    question: 'A train travels at 3/4 of its usual speed and reaches its destination 20 minutes late. What is its usual time to cover the distance?',
    options: ['45 mins', '60 mins', '75 mins', '80 mins'],
    correctAnswer: 1,
    sectionId: 1,
  },
  {
    id: 9,
    question: 'Two pipes P and Q can fill a tank in 20 and 30 minutes respectively. If both pipes are opened together, after how many minutes should P be closed so that the tank is full in 15 minutes?',
    options: ['6 mins', '8 mins', '10 mins', '12 mins'],
    correctAnswer: 2,
    sectionId: 1,
  },
  {
    id: 10,
    question: 'A man runs 10 km, while B runs 9 km in the same time. When B runs 10 km, C runs 9 km. By what distance does A beat C in a 10 km race?',
    options: ['1.5 km', '1.9 km', '2.1 km', '1 km'],
    correctAnswer: 1,
    sectionId: 1,
  },
  {
    id: 11,
    question: 'In how many ways can the letters of the word "CORPORATION" be arranged so that the vowels always come together?',
    options: ['810', '14400', '50400', '5760'],
    correctAnswer: 2,
    sectionId: 1,
  },
  {
    id: 12,
    question: 'A box contains 10 light bulbs, 3 of which are defective. If 2 bulbs are drawn at random, what is the probability that at least one is defective?',
    options: ['7/15', '8/15', '13/15', '1/2'],
    correctAnswer: 1,
    sectionId: 1,
  },
  {
    id: 13,
    question: 'What is the mean proportional between the mean proportionals of (2/7 and 32/343) and (2 and 1/5000)?',
    options: ['3/35', '4/35', '2/35', '2/175'],
    correctAnswer: 2,
    sectionId: 1,
  },
  {
    id: 14,
    question: 'A bag contains 6 red, 4 blue, and 2 green balls. If 3 balls are picked, what is the probability that they are of different colors?',
    options: ['12/55', '13/55', '16/55', '18/55'],
    correctAnswer: 0,
    sectionId: 1,
  },
  {
    id: 15,
    question: 'The length, breadth, and height of a room are in the ratio 3:2:1. If the breadth and height are halved while the length is doubled, what is the percentage change in the area of the four walls?',
    options: ['Decreases by 15%', 'Decreases by 18.75%', 'Decreases by 30%', 'No change'],
    correctAnswer: 1,
    sectionId: 1,
  },
  {
    id: 16,
    question: 'A sector of a pizza with a diameter of 30 cm has an arc length of 8 cm. What is the area of this sector?',
    options: ['120π', '60', '60π', '120'],
    correctAnswer: 1,
    sectionId: 1,
  },
  {
    id: 17,
    question: 'If the radius of a cylinder is increased by 25%, by what percent should the height be decreased so that the volume remains the same?',
    options: ['36%', '40%', '25%', '50%'],
    correctAnswer: 0,
    sectionId: 1,
  },
  {
    id: 18,
    question: 'Six bags contain 18, 19, 21, 23, 25, and 34 marbles. One bag contains only chipped marbles. Ria takes 3 bags and Ruhi takes 2 bags. Ria has exactly twice as many marbles as Ruhi. How many chipped marbles are in the remaining bag?',
    options: ['19', '21', '23', '25'],
    correctAnswer: 2,
    sectionId: 1,
  },
  {
    id: 19,
    question: 'A and B invest in a business in the ratio 3:2. 5% of the total profit goes to charity. If A\'s share is ₹855, what is the total profit?',
    options: ['₹1425', '₹1500', '₹1575', '₹1800'],
    correctAnswer: 1,
    sectionId: 1,
  },
  {
    id: 20,
    question: 'Find the unit digit of 7^105.',
    options: ['1', '3', '7', '9'],
    correctAnswer: 2,
    sectionId: 1,
  },
];

// Sample Logical Reasoning Questions
export const logicalReasoning = [
  {
    id: 21,
    question: 'Six people (P, Q, R, S, T, and U) are sitting around a hexagonal table. P is opposite to U. Q is to the immediate right of R. S is between P and R. T is to the left of U. Who is sitting to the immediate left of P?',
    options: ['R', 'S', 'T', 'Q'],
    correctAnswer: 1,
    sectionId: 2,
  },
  {
    id: 22,
    question: 'Seven boxes (A, B, C, D, E, F, G) are stacked one above the other. Box C is three places above G. Only two boxes are between G and B. Box D is immediately below B. Box A is above E but below F. If B is at the bottom, which box is at the top?',
    options: ['F', 'C', 'A', 'D'],
    correctAnswer: 0,
    sectionId: 2,
  },
  {
    id: 23,
    question: 'Some Engineers are Managers. All Managers are Leaders. No Leader is a Lazy person. Which conclusion follows? I. Some Engineers are Leaders. II. No Manager is a Lazy person. III. Some Leaders are Engineers.',
    options: ['Only I and II follow', 'Only II and III follow', 'All follow', 'None follows'],
    correctAnswer: 2,
    sectionId: 2,
  },
  {
    id: 24,
    question: 'Which diagram best represents the relationship among Writers, Doctors, and Men?',
    options: ['Three disjoint circles', 'Two circles inside one large circle', 'Three intersecting circles', 'Two intersecting circles with one disjoint'],
    correctAnswer: 2,
    sectionId: 2,
  },
  {
    id: 25,
    question: 'If A + B means A is the father of B, A - B means A is the wife of B, A * B means A is the brother of B, and A / B means A is the daughter of B, which shows P is the paternal uncle of S?',
    options: ['P * Q / R + S', 'P * R + Q / S', 'P * R + Q - S', 'P + R * Q / S'],
    correctAnswer: 1,
    sectionId: 2,
  },
  {
    id: 26,
    question: 'In a certain code, ORANGE is coded as 72 and GRAPE is coded as 48. How will APPLE be coded?',
    options: ['50', '42', '60', '35'],
    correctAnswer: 0,
    sectionId: 2,
  },
  {
    id: 27,
    question: 'What is the code for "bright" in a code language? Statement I: "sky is bright" is coded as "de ra fa". Statement II: "sun is bright" is coded as "de gi fa".',
    options: ['I alone is sufficient', 'II alone is sufficient', 'Both I and II together are sufficient', 'Both I and II together are NOT sufficient'],
    correctAnswer: 3,
    sectionId: 2,
  },
  {
    id: 28,
    question: 'The government has decided to hike the prices of petrol and diesel to reduce the fiscal deficit. Which assumption is implicit? I. People will reduce use of private vehicles. II. The government will collect more revenue.',
    options: ['Only I is implicit', 'Only II is implicit', 'Both I and II are implicit', 'Neither I nor II is implicit'],
    correctAnswer: 1,
    sectionId: 2,
  },
  {
    id: 29,
    question: 'Several students were caught using AI tools to write their thesis. Course of Action: I. All students should be expelled immediately. II. Universities should implement AI-detection and establish guidelines.',
    options: ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither follows'],
    correctAnswer: 1,
    sectionId: 2,
  },
  {
    id: 30,
    question: 'Complete the series: 4, 18, 48, 100, 180, ?',
    options: ['252', '294', '310', '284'],
    correctAnswer: 1,
    sectionId: 2,
  },
  {
    id: 31,
    question: 'Find the missing term: BCF, CDH, DEI, ?',
    options: ['EFJ', 'EFK', 'EGL', 'FGJ'],
    correctAnswer: 1,
    sectionId: 2,
  },
  {
    id: 32,
    question: 'Which figure comes next in the sequence? (Square moving clockwise, dot moving anti-clockwise)',
    options: ['Figure A', 'Figure B', 'Figure C', 'Figure D'],
    correctAnswer: 0,
    sectionId: 2,
  },
  {
    id: 33,
    question: 'A candidate must be a graduate with 60% marks, be 21-25 years old, and clear entrance with 70%. If a candidate meets all except (1) but has a Master\'s, case is referred to Dean. Candidate X: 55% graduation, 75% Master\'s, 72% entrance, 23 years old. Decision?',
    options: ['Select', 'Reject', 'Refer to Dean', 'Data inadequate'],
    correctAnswer: 2,
    sectionId: 2,
  },
  {
    id: 34,
    question: 'At what angle are the hands of a clock inclined at 4:20?',
    options: ['0°', '5°', '10°', '20°'],
    correctAnswer: 2,
    sectionId: 2,
  },
  {
    id: 35,
    question: 'If 15th August 2023 was a Tuesday, what day was 15th August 2026?',
    options: ['Thursday', 'Friday', 'Saturday', 'Sunday'],
    correctAnswer: 2,
    sectionId: 2,
  },
  {
    id: 36,
    question: 'If "study hard for better future" becomes "better for future hard study", what will "success requires consistent daily effort" become?',
    options: ['consistent daily effort requires success', 'daily effort requires consistent success', 'effort daily requires consistent success', 'success effort daily requires consistent'],
    correctAnswer: 1,
    sectionId: 2,
  },
  {
    id: 37,
    question: 'Find the odd one out: 121, 169, 225, 289',
    options: ['121', '169', '225', '289'],
    correctAnswer: 2,
    sectionId: 2,
  },
  {
    id: 38,
    question: 'If PAPER is written as SBTFS, how is STAMP written?',
    options: ['TUBNT', 'TVBQN', 'TWCRP', 'UVCRO'],
    correctAnswer: 1,
    sectionId: 2,
  },
  {
    id: 39,
    question: 'How many triangles are in a square with both diagonals and mid-point lines drawn?',
    options: ['12', '16', '14', '18'],
    correctAnswer: 1,
    sectionId: 2,
  },
  {
    id: 40,
    question: 'A man walks 5km North, turns right and walks 3km, then turns right again and walks 5km. In which direction is he from the starting point?',
    options: ['North', 'South', 'East', 'West'],
    correctAnswer: 2,
    sectionId: 2,
  },
];

// Sample Verbal Ability Questions
export const verbalAbility = [
  {
    id: 41,
    question: 'Identify the part of the sentence that contains an error: "The committee / has been unable / to agree among itself / about the proposed changes."',
    options: ['A', 'B', 'C', 'D'],
    correctAnswer: 2,
    sectionId: 3,
  },
  {
    id: 42,
    question: 'Select the most grammatically correct version: If he would have worked harder, he would have passed the examination.',
    options: ['had worked', 'would work', 'has worked', 'should have worked'],
    correctAnswer: 0,
    sectionId: 3,
  },
  {
    id: 43,
    question: 'Choose the correct word: The CEO\'s speech was so ______ that several board members were moved to tears.',
    options: ['Stoic', 'Poignant', 'Laconic', 'Pedantic'],
    correctAnswer: 1,
    sectionId: 3,
  },
  {
    id: 44,
    question: 'Technology has become so ______ in our daily lives that it is almost impossible to ______ a day without it.',
    options: ['ubiquitous ... envision', 'sporadic ... tolerate', 'obsolete ... remember', 'essential ... survive'],
    correctAnswer: 0,
    sectionId: 3,
  },
  {
    id: 45,
    question: 'Despite the ______ of the evidence, the judge remained ______ in his belief of the defendant\'s innocence.',
    options: ['paucity ... wavering', 'abundance ... skeptical', 'preponderance ... steadfast', 'lack ... indifferent'],
    correctAnswer: 2,
    sectionId: 3,
  },
  {
    id: 46,
    question: 'Arrange the sentences logically: Q: Python is a versatile programming language known for its readability. S: Its simple syntax allows beginners to pick it up quickly. P: This makes it a popular choice for developers worldwide. R: Furthermore, its extensive libraries simplify complex tasks like AI and data analysis.',
    options: ['QSPR', 'QSRP', 'SQRP', 'PQRS'],
    correctAnswer: 0,
    sectionId: 3,
  },
  {
    id: 47,
    question: 'Arrange the sentences logically: Q: Digital transformation has accelerated rapidly over the last few years. R: This evolution has enabled businesses to maintain continuity during crises. P: However, the shift to remote work has also blurred the lines between personal and professional life. S: Many employees now find themselves working longer hours than they did in a traditional office.',
    options: ['QRPS', 'QSRP', 'RQPS', 'QSPR'],
    correctAnswer: 0,
    sectionId: 3,
  },
  {
    id: 48,
    question: 'Choose the synonym for the word "EPHEMERAL".',
    options: ['Eternal', 'Transitory', 'Resilient', 'Monotonous'],
    correctAnswer: 1,
    sectionId: 3,
  },
  {
    id: 49,
    question: 'Choose the antonym for the word "ABSTAIN".',
    options: ['Refrain', 'Indulge', 'Forgo', 'Resist'],
    correctAnswer: 1,
    sectionId: 3,
  },
  {
    id: 50,
    question: 'Select the correct idiom: "I know you\'re nervous about the presentation, but don\'t worry, you\'ll ____."',
    options: ['break a leg', 'pull someone\'s leg', 'hit the hay', 'burn the midnight oil'],
    correctAnswer: 0,
    sectionId: 3,
  },
  {
    id: 51,
    question: 'Based on the passage about globalization: What is the tone of the author?',
    options: ['Enthusiastic', 'Critical', 'Objective', 'Apathetic'],
    correctAnswer: 2,
    sectionId: 3,
  },
  {
    id: 52,
    question: 'What can be inferred from the passage about globalization\'s impact?',
    options: ['Globalization only helps rich countries', 'Unskilled laborers have benefited the most', 'The benefits of globalization are not distributed equally', 'Developing nations should stop globalization'],
    correctAnswer: 2,
    sectionId: 3,
  },
  {
    id: 53,
    question: 'Select the correct preposition: "He is very blind ____ his own faults, yet he criticizes others constantly."',
    options: ['with', 'of', 'to', 'at'],
    correctAnswer: 2,
    sectionId: 3,
  },
  {
    id: 54,
    question: 'Fill in the blank with the correct phrase: "Scarcely had the teacher entered the room ____ the students stopped talking."',
    options: ['then', 'than', 'when', 'so'],
    correctAnswer: 2,
    sectionId: 3,
  },
  {
    id: 55,
    question: 'Identify the correctly spelled word.',
    options: ['Accommodate', 'Accomodate', 'Acomodate', 'Acommodate'],
    correctAnswer: 0,
    sectionId: 3,
  },
];

// Sample Advanced Aptitude Questions
export const advancedAptitude = [
  {
    id: 56,
    question: 'Find the number of trailing zeros in the product 1¹ × 2² × 3³ × ... × 50⁵⁰.',
    options: ['250', '350', '400', '450'],
    correctAnswer: 1,
    sectionId: 4,
  },
  {
    id: 57,
    question: 'What is the remainder when 2²⁰²⁶ is divided by 7?',
    options: ['1', '2', '4', '6'],
    correctAnswer: 1,
    sectionId: 4,
  },
  {
    id: 58,
    question: 'If f(x) + f(1-x) = 10, then what is the value of Σ f(r/100) for r=1 to 99?',
    options: ['490', '495', '500', '990'],
    correctAnswer: 1,
    sectionId: 4,
  },
  {
    id: 59,
    question: 'A bag contains 5 red, 4 green, and 3 blue marbles. If 4 marbles are chosen at random, what is the probability that there is at least one marble of each color?',
    options: ['11/55', '18/55', '27/55', '31/55'],
    correctAnswer: 1,
    sectionId: 4,
  },
  {
    id: 60,
    question: 'How many 4-digit numbers can be formed using digits 1, 2, 3, 4, 5, 6 such that the number is divisible by 4 and repetition is allowed?',
    options: ['324', '432', '216', '108'],
    correctAnswer: 0,
    sectionId: 4,
  },
  {
    id: 61,
    question: 'A solid metallic cone of radius 12 cm and height 24 cm is melted and recast into small spheres of radius 2 cm each. How many such spheres can be formed?',
    options: ['108', '54', '72', '144'],
    correctAnswer: 1,
    sectionId: 4,
  },
  {
    id: 62,
    question: 'In a circle of radius 10 cm, two parallel chords of length 12 cm and 16 cm are drawn on opposite sides of the center. What is the distance between the chords?',
    options: ['14 cm', '2 cm', '10 cm', '12 cm'],
    correctAnswer: 0,
    sectionId: 4,
  },
  {
    id: 63,
    question: 'A, B, and C can complete a piece of work in 20, 30, and 60 days respectively. If A is assisted by B and C on every third day, in how many days will the work be completed?',
    options: ['12 days', '15 days', '16 days', '18 days'],
    correctAnswer: 1,
    sectionId: 4,
  },
  {
    id: 64,
    question: 'A man can row 6 km/h in still water. If the speed of the current is 2 km/h, it takes him 3 hours more in upstream than in downstream for the same distance. The distance is:',
    options: ['12 km', '18 km', '24 km', '30 km'],
    correctAnswer: 2,
    sectionId: 4,
  },
  {
    id: 65,
    question: 'If the sum of the first 10 terms of an AP is 155 and the sum of the first 20 terms is 610, find the first term.',
    options: ['a=2', 'a=3', 'a=5', 'a=1'],
    correctAnswer: 0,
    sectionId: 4,
  },
  {
    id: 66,
    question: 'Find the value of x if log₂(x-1) + log₂(x+1) = 3.',
    options: ['3', '√7', '√10', '4'],
    correctAnswer: 0,
    sectionId: 4,
  },
  {
    id: 67,
    question: 'Product A increased from 5000 to 6000 units (2023-2024). Product B increased from 5500 to 6000 units (2024-2025). What is the ratio of percentage increases?',
    options: ['11:15', '22:9', '20:11', '15:8'],
    correctAnswer: 1,
    sectionId: 4,
  },
  {
    id: 68,
    question: 'In a group of 100 students, 60 like Java, 50 like Python, 30 like C++. 20 like Java and Python, 15 like Python and C++, 10 like Java and C++. 5 like all three. How many like exactly two languages?',
    options: ['30', '35', '40', '45'],
    correctAnswer: 0,
    sectionId: 4,
  },
  {
    id: 69,
    question: 'If 2^(x+y) = 32 and 2^(x-y) = 8, find x² + y².',
    options: ['17', '25', '10', '20'],
    correctAnswer: 0,
    sectionId: 4,
  },
  {
    id: 70,
    question: 'A container contains 60 liters of milk. 6 liters are taken out and replaced by water. This process is repeated once more. How much milk is left?',
    options: ['48.6 liters', '54 liters', '49.2 liters', '50.4 liters'],
    correctAnswer: 0,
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
