import { TopicQuestion } from './topicsData';
import { generateProceduralQuestion, shuffleArray } from './questionGenerators';

// Helper to generate a question bank for any topic
export function generateCuratedQuestions(topicId: string): TopicQuestion[] {
  const list: TopicQuestion[] = [];

  switch (topicId) {
    case 'number_basics':
      // 25+ questions for Number Basics (0-99)
      list.push(
        {
          id: 101,
          categoryPillEn: 'BETWEEN NUMBER',
          categoryPillKn: 'ನಡುವಿನ ಸಂಖ್ಯೆ',
          questionEn: 'What number comes between 87 and 89?\n87 , ____ , 89',
          questionKn: '87 ಮತ್ತು 89 ರ ನಡುವೆ ಬರುವ ಸಂಖ್ಯೆ ಯಾವುದು?\n87 , ____ , 89',
          options: [
            { id: 'a', textEn: '91', textKn: '91', isCorrect: false },
            { id: 'b', textEn: '88', textKn: '88', isCorrect: true },
            { id: 'c', textEn: '93', textKn: '93', isCorrect: false },
            { id: 'd', textEn: '85', textKn: '85', isCorrect: false },
          ],
          hintEn: 'Count: 87, 88, 89.',
          hintKn: '87 ರ ಮುಂದಿನ ಸಂಖ್ಯೆ 88.',
          explanationEn: '88 is between 87 and 89.',
          explanationKn: '87 ಮತ್ತು 89 ರ ನಡುವೆ 88 ಬರುತ್ತದೆ.',
        },
        {
          id: 102,
          categoryPillEn: 'IDENTIFY THE NUMBER',
          categoryPillKn: 'ಸಂಖ್ಯೆಯನ್ನು ಗುರುತಿಸಿ',
          questionEn: 'Identify and pick this number: 69',
          questionKn: 'ಈ ಸಂಖ್ಯೆಯನ್ನು ಗುರುತಿಸಿ: 69 (ಅರವತ್ತೊಂಬತ್ತು)',
          options: [
            { id: 'a', textEn: '83', textKn: '83', isCorrect: false },
            { id: 'b', textEn: '65', textKn: '65', isCorrect: false },
            { id: 'c', textEn: '60', textKn: '60', isCorrect: false },
            { id: 'd', textEn: '69', textKn: '69', isCorrect: true },
          ],
          hintEn: '6 tens and 9 ones.',
          hintKn: '6 ಹತ್ತು ಮತ್ತು 9 ಬಿಡಿ.',
          explanationEn: '69 has 6 tens and 9 ones.',
          explanationKn: '69 ಸಂಖ್ಯೆಯು ಅರವತ್ತೊಂಬತ್ತು.',
        },
        {
          id: 103,
          categoryPillEn: 'BEFORE NUMBER',
          categoryPillKn: 'ಹಿಂದಿನ ಸಂಖ್ಯೆ',
          questionEn: 'What number comes immediately before 50?',
          questionKn: '50 ರ ತಕ್ಷಣ ಹಿಂದಿನ ಸಂಖ್ಯೆ ಯಾವುದು?',
          options: [
            { id: 'a', textEn: '49', textKn: '49', isCorrect: true },
            { id: 'b', textEn: '51', textKn: '51', isCorrect: false },
            { id: 'c', textEn: '40', textKn: '40', isCorrect: false },
            { id: 'd', textEn: '60', textKn: '60', isCorrect: false },
          ],
          hintEn: 'Subtract 1 from 50 to find the predecessor.',
          hintKn: 'ಹಿಂದಿನ ಸಂಖ್ಯೆಯನ್ನು ತಿಳಿಯಲು 50 ರಿಂದ 1 ನ್ನು ಕಳೆಯಿರಿ.',
          explanationEn: '50 - 1 = 49. 49 is the predecessor of 50.',
          explanationKn: '50 - 1 = 49. 50 ರ ಹಿಂದಿನ ಸಂಖ್ಯೆ 49 ಆಗಿದೆ.',
        },
        {
          id: 104,
          categoryPillEn: 'AFTER NUMBER',
          categoryPillKn: 'ಮುಂದಿನ ಸಂಖ್ಯೆ',
          questionEn: 'What number comes immediately after 79?',
          questionKn: '79 ರ ತಕ್ಷಣ ಮುಂದಿನ ಸಂಖ್ಯೆ ಯಾವುದು?',
          options: [
            { id: 'a', textEn: '78', textKn: '78', isCorrect: false },
            { id: 'b', textEn: '80', textKn: '80', isCorrect: true },
            { id: 'c', textEn: '89', textKn: '89', isCorrect: false },
            { id: 'd', textEn: '90', textKn: '90', isCorrect: false },
          ],
          hintEn: 'Add 1 to 79 to find the successor.',
          hintKn: 'ಮುಂದಿನ ಸಂಖ್ಯೆಯನ್ನು ತಿಳಿಯಲು 79 ಕ್ಕೆ 1 ನ್ನು ಸೇರಿಸಿ.',
          explanationEn: '79 + 1 = 80. 80 comes right after 79.',
          explanationKn: '79 + 1 = 80. 79 ರ ನಂತರ 80 ಬರುತ್ತದೆ.',
        },
        {
          id: 105,
          categoryPillEn: 'PLACE VALUE: TENS',
          categoryPillKn: 'ಸ್ಥಾನಬೆಲೆ: ಹತ್ತುಗಳು',
          questionEn: 'In the number 84, what is the place value of digit 8?',
          questionKn: '84 ಸಂಖ್ಯೆಯಲ್ಲಿ 8 ರ ಸ್ಥಾನಬೆಲೆ ಎಷ್ಟು?',
          options: [
            { id: 'a', textEn: '8', textKn: '8', isCorrect: false },
            { id: 'b', textEn: '80', textKn: '80', isCorrect: true },
            { id: 'c', textEn: '800', textKn: '800', isCorrect: false },
            { id: 'd', textEn: '4', textKn: '4', isCorrect: false },
          ],
          hintEn: 'Check whether digit 8 is in the tens place (multiply by 10) or units place.',
          hintKn: '8 ಸಂಖ್ಯೆಯು ಹತ್ತರ ಸ್ಥಾನದಲ್ಲಿದೆಯೇ ಎಂದು ನೋಡಿ (10 ರಿಂದ ಗುಣಿಸಿ).',
          explanationEn: '8 is in the tens place: 8 × 10 = 80.',
          explanationKn: '8 ಹತ್ತರ ಸ್ಥಾನದಲ್ಲಿದ್ದು ಅದರ ಸ್ಥಾನಬೆಲೆ 8 × 10 = 80 ಆಗಿದೆ.',
        },
        {
          id: 106,
          categoryPillEn: 'PLACE VALUE: ONES',
          categoryPillKn: 'ಸ್ಥಾನಬೆಲೆ: ಬಿಡಿಗಳು',
          questionEn: 'In the number 97, what digit is in the units (ones) place?',
          questionKn: '97 ಸಂಖ್ಯೆಯಲ್ಲಿ ಬಿಡಿ ಸ್ಥಾನದಲ್ಲಿರುವ ಅಂಕಿ ಯಾವುದು?',
          options: [
            { id: 'a', textEn: '9', textKn: '9', isCorrect: false },
            { id: 'b', textEn: '7', textKn: '7', isCorrect: true },
            { id: 'c', textEn: '90', textKn: '90', isCorrect: false },
            { id: 'd', textEn: '70', textKn: '70', isCorrect: false },
          ],
          hintEn: 'Look at the rightmost digit.',
          hintKn: 'ಬಲಭಾಗದ ಕೊನೆಯ ಅಂಕಿಯನ್ನು ನೋಡಿ.',
          explanationEn: '7 is in the units place.',
          explanationKn: '7 ಬಿಡಿ ಸ್ಥಾನದಲ್ಲಿದೆ.',
        },
        {
          id: 107,
          categoryPillEn: 'EXPANDED FORM',
          categoryPillKn: 'ವಿಸ್ತೃತ ರೂಪ',
          questionEn: 'What is the expanded form of 65?',
          questionKn: '65 ರ ವಿಸ್ತೃತ ರೂಪ ಯಾವುದು?',
          options: [
            { id: 'a', textEn: '60 + 5', textKn: '60 + 5', isCorrect: true },
            { id: 'b', textEn: '6 + 5', textKn: '6 + 5', isCorrect: false },
            { id: 'c', textEn: '50 + 6', textKn: '50 + 6', isCorrect: false },
            { id: 'd', textEn: '600 + 5', textKn: '600 + 5', isCorrect: false },
          ],
          hintEn: '6 tens (60) + 5 ones (5).',
          hintKn: '6 ಹತ್ತುಗಳು (60) + 5 ಬಿಡಿಗಳು (5).',
          explanationEn: '65 = 60 + 5.',
          explanationKn: '65 = 60 + 5 ಆಗಿದೆ.',
        },
        {
          id: 108,
          categoryPillEn: 'NUMBER IN WORDS',
          categoryPillKn: 'ಅಕ್ಷರಗಳಲ್ಲಿ ಸಂಖ್ಯೆ',
          questionEn: 'Which number is "Forty-Seven"?',
          questionKn: '"ನಲವತ್ತೇಳು" ಎಂಬ ಸಂಖ್ಯೆ ಯಾವುದು?',
          options: [
            { id: 'a', textEn: '74', textKn: '74', isCorrect: false },
            { id: 'b', textEn: '47', textKn: '47', isCorrect: true },
            { id: 'c', textEn: '407', textKn: '407', isCorrect: false },
            { id: 'd', textEn: '57', textKn: '57', isCorrect: false },
          ],
          hintEn: '4 tens and 7 ones.',
          hintKn: '4 ಹತ್ತು ಮತ್ತು 7 ಬಿಡಿ.',
          explanationEn: 'Forty-seven is written as 47.',
          explanationKn: 'ನಲವತ್ತೇಳು = 47.',
        }
      );
      // Fill to 25 with dynamic variations
      for (let i = 109; i <= 130; i++) {
        list.push(generateProceduralQuestion('number_basics', i));
      }
      break;

    case 'number_comparison':
      // 25+ questions for Comparison
      list.push(
        {
          id: 201,
          categoryPillEn: 'GREATER THAN / LESS THAN',
          categoryPillKn: 'ದೊಡ್ಡದು / ಚಿಕ್ಕದು',
          questionEn: 'Which comparison symbol is correct?\n92 [ ? ] 79',
          questionKn: 'ಯಾವ ಹೋಲಿಕೆ ಚಿಹ್ನೆ ಸರಿಯಾಗಿದೆ?\n92 [ ? ] 79',
          options: [
            { id: 'a', textEn: '>', textKn: '>', isCorrect: true },
            { id: 'b', textEn: '<', textKn: '<', isCorrect: false },
            { id: 'c', textEn: '=', textKn: '=', isCorrect: false },
            { id: 'd', textEn: '+', textKn: '+', isCorrect: false },
          ],
          hintEn: '92 has 9 tens, 79 has 7 tens. 9 tens > 7 tens.',
          hintKn: '92 ರಲ್ಲಿ 9 ಹತ್ತುಗಳಿವೆ, 79 ರಲ್ಲಿ 7 ಹತ್ತುಗಳಿವೆ. ಆದ್ದರಿಂದ 92 > 79.',
          explanationEn: '92 is greater than 79 (92 > 79).',
          explanationKn: '92 ಯು 79 ಕ್ಕಿಂತ ದೊಡ್ಡದಾಗಿದೆ (92 > 79).',
        },
        {
          id: 202,
          categoryPillEn: 'GREATEST NUMBER',
          categoryPillKn: 'ಅತ್ಯಂತ ದೊಡ್ಡ ಸಂಖ್ಯೆ',
          questionEn: 'Which is the greatest number among: 45, 89, 72, 91?',
          questionKn: 'ಇವುಗಳಲ್ಲಿ ಅತ್ಯಂತ ದೊಡ್ಡ ಸಂಖ್ಯೆ ಯಾವುದು: 45, 89, 72, 91?',
          options: [
            { id: 'a', textEn: '89', textKn: '89', isCorrect: false },
            { id: 'b', textEn: '72', textKn: '72', isCorrect: false },
            { id: 'c', textEn: '91', textKn: '91', isCorrect: true },
            { id: 'd', textEn: '45', textKn: '45', isCorrect: false },
          ],
          hintEn: 'Compare the tens digit: 91 has 9 tens.',
          hintKn: 'ಹತ್ತರ ಸ್ಥಾನದ ಅಂಕಿಯನ್ನು ಹೋಲಿಸಿ: 91 ಅತ್ಯಂತ ದೊಡ್ಡದಾಗಿದೆ.',
          explanationEn: '91 is the greatest number.',
          explanationKn: '91 ಅತ್ಯಂತ ದೊಡ್ಡ ಸಂಖ್ಯೆಯಾಗಿದೆ.',
        },
        {
          id: 203,
          categoryPillEn: 'SMALLEST NUMBER',
          categoryPillKn: 'ಅತ್ಯಂತ ಚಿಕ್ಕ ಸಂಖ್ಯೆ',
          questionEn: 'Which is the smallest number among: 38, 19, 54, 27?',
          questionKn: 'ಇವುಗಳಲ್ಲಿ ಅತ್ಯಂತ ಚಿಕ್ಕ ಸಂಖ್ಯೆ ಯಾವುದು: 38, 19, 54, 27?',
          options: [
            { id: 'a', textEn: '19', textKn: '19', isCorrect: true },
            { id: 'b', textEn: '27', textKn: '27', isCorrect: false },
            { id: 'c', textEn: '38', textKn: '38', isCorrect: false },
            { id: 'd', textEn: '54', textKn: '54', isCorrect: false },
          ],
          hintEn: '19 has the smallest tens digit (1 ten).',
          hintKn: '19 ರಲ್ಲಿ 1 ಹತ್ತು ಮಾತ್ರ ಇದೆ.',
          explanationEn: '19 is the smallest number.',
          explanationKn: '19 ಅತ್ಯಂತ ಚಿಕ್ಕ ಸಂಖ್ಯೆಯಾಗಿದೆ.',
        },
        {
          id: 204,
          categoryPillEn: 'EQUAL NUMBERS',
          categoryPillKn: 'ಸಮ ಸಂಖ್ಯೆಗಳು',
          questionEn: 'Which symbol fits in: 50 + 8 [ ? ] 58',
          questionKn: '50 + 8 [ ? ] 58 ಇಲ್ಲಿ ಯಾವ ಚಿಹ್ನೆ ಸರಿ?',
          options: [
            { id: 'a', textEn: '=', textKn: '=', isCorrect: true },
            { id: 'b', textEn: '>', textKn: '>', isCorrect: false },
            { id: 'c', textEn: '<', textKn: '<', isCorrect: false },
            { id: 'd', textEn: '≠', textKn: '≠', isCorrect: false },
          ],
          hintEn: 'Add the expression on the left (50 + 8) and compare it to 58.',
          hintKn: 'ಎಡಭಾಗದ (50 + 8) ಮೊತ್ತವನ್ನು ಕಂಡುಹಿಡಿದು 58 ಕ್ಕೆ ಹೋಲಿಕೆ ಮಾಡಿ.',
          explanationEn: '50 + 8 equals 58 (58 = 58). Both values are equal.',
          explanationKn: '50 + 8 = 58 ಆಗಿದೆ. ಎರಡೂ ಕಡೆ ಸಮಾನವಾಗಿವೆ (=).',
        }
      );
      for (let i = 205; i <= 230; i++) {
        list.push(generateProceduralQuestion('number_comparison', i));
      }
      break;

    case 'addition':
      // 25+ questions for Addition
      list.push(
        {
          id: 501,
          categoryPillEn: '2-DIGIT ADDITION',
          categoryPillKn: '2-ಅಂಕಿಯ ಸಂಕಲನ',
          questionEn: '48 + 25 = ?',
          questionKn: '48 + 25 = ?',
          options: [
            { id: 'a', textEn: '63', textKn: '63', isCorrect: false },
            { id: 'b', textEn: '73', textKn: '73', isCorrect: true },
            { id: 'c', textEn: '83', textKn: '83', isCorrect: false },
            { id: 'd', textEn: '72', textKn: '72', isCorrect: false },
          ],
          hintEn: 'Add the units first (8 + 5) and carry over 1 ten to the tens column.',
          hintKn: 'ಮೊದಲು ಬಿಡಿ ಸ್ಥಾನಗಳನ್ನು (8 + 5) ಕೂಡಿ, ನಂತರ 1 ದಶಕವನ್ನು ಹತ್ತರ ಸ್ಥಾನಕ್ಕೆ ಸೇರಿಸಿ.',
          explanationEn: 'Units: 8 + 5 = 13 (write 3, carry 1). Tens: 4 + 2 + 1 = 7. Result = 73.',
          explanationKn: 'ಬಿಡಿ: 8 + 5 = 13 (3 ಬರೆದು 1 ದಶಕ). ಹತ್ತು: 4 + 2 + 1 = 7. ಉತ್ತರ = 73.',
        },
        {
          id: 502,
          categoryPillEn: 'STORY ADDITION',
          categoryPillKn: 'ಕಥಾರೂಪದ ಸಂಕಲನ',
          questionEn: 'Ravi has 34 marbles and Amit gives him 28 more marbles. How many marbles does Ravi have now?',
          questionKn: 'ರವಿ ಬಳಿ 34 ಗೋಲಿಗಳಿದ್ದವು. ಅಮಿತ್ ಅವನಿಗೆ ಇನ್ನೂ 28 ಗೋಲಿಗಳನ್ನು ಕೊಟ್ಟನು. ಈಗ ರವಿ ಬಳಿ ಒಟ್ಟು ಎಷ್ಟು ಗೋಲಿಗಳಿವೆ?',
          options: [
            { id: 'a', textEn: '52', textKn: '52', isCorrect: false },
            { id: 'b', textEn: '62', textKn: '62', isCorrect: true },
            { id: 'c', textEn: '72', textKn: '72', isCorrect: false },
            { id: 'd', textEn: '64', textKn: '64', isCorrect: false },
          ],
          hintEn: 'Add the marbles Ravi had to the extra marbles Amit gave him.',
          hintKn: 'ರವಿಯ ಬಳಿ ಇದ್ದ ಗೋಲಿಗಳಿಗೆ ಅಮಿತ್ ಕೊಟ್ಟ ಗೋಲಿಗಳನ್ನು ಸೇರಿಸಿ ಕೂಡಿರಿ.',
          explanationEn: '34 + 28 = 62 marbles in total.',
          explanationKn: '34 + 28 = ಒಟ್ಟು 62 ಗೋಲಿಗಳು.',
        },
        {
          id: 503,
          categoryPillEn: 'ADDING TENS',
          categoryPillKn: 'ಹತ್ತುಗಳ ಸಂಕಲನ',
          questionEn: '50 + 40 = ?',
          questionKn: '50 + 40 = ?',
          options: [
            { id: 'a', textEn: '80', textKn: '80', isCorrect: false },
            { id: 'b', textEn: '90', textKn: '90', isCorrect: true },
            { id: 'c', textEn: '100', textKn: '100', isCorrect: false },
            { id: 'd', textEn: '70', textKn: '70', isCorrect: false },
          ],
          hintEn: 'Think of 5 tens plus 4 tens.',
          hintKn: '5 ಹತ್ತುಗಳು ಮತ್ತು 4 ಹತ್ತುಗಳನ್ನು ಒಟ್ಟುಗೂಡಿಸಿ.',
          explanationEn: '5 tens + 4 tens = 9 tens = 90.',
          explanationKn: '5 ಹತ್ತು + 4 ಹತ್ತು = 9 ಹತ್ತು = 90 ಆಗಿದೆ.',
        }
      );
      for (let i = 504; i <= 530; i++) {
        list.push(generateProceduralQuestion('addition', i));
      }
      break;

    case 'subtraction':
      list.push(
        {
          id: 601,
          categoryPillEn: 'SUBTRACTION WITH BORROWING',
          categoryPillKn: 'ದಶಕ ಪಡೆದು ಕಳೆಯುವುದು',
          questionEn: '75 - 38 = ?',
          questionKn: '75 - 38 = ?',
          options: [
            { id: 'a', textEn: '47', textKn: '47', isCorrect: false },
            { id: 'b', textEn: '37', textKn: '37', isCorrect: true },
            { id: 'c', textEn: '33', textKn: '33', isCorrect: false },
            { id: 'd', textEn: '43', textKn: '43', isCorrect: false },
          ],
          hintEn: 'Since 5 is smaller than 8 in the units place, borrow 1 ten (10) from the tens digit 7.',
          hintKn: 'ಬಿಡಿ ಸ್ಥಾನದಲ್ಲಿ 5 ರಿಂದ 8 ಕಳೆಯಲು ಸಾಧ್ಯವಿಲ್ಲದ ಕಾರಣ 7 ರಿಂದ 1 ದಶಕ ಪಡೆಯಿರಿ.',
          explanationEn: 'Borrow 1 ten: 15 - 8 = 7. Remaining tens: 6 - 3 = 3. Result = 37.',
          explanationKn: 'ದಶಕ ಪಡೆದಾಗ: 15 - 8 = 7. ಉಳಿದ ಹತ್ತು: 6 - 3 = 3. ಉತ್ತರ = 37.',
        },
        {
          id: 602,
          categoryPillEn: 'STORY SUBTRACTION',
          categoryPillKn: 'ಕಥಾರೂಪದ ವ್ಯವಕಲನ',
          questionEn: 'A mango tree had 60 mangoes. A storm blew away 24 mangoes. How many mangoes are left on the tree?',
          questionKn: 'ಒಂದು ಮಾವಿನ ಮರದಲ್ಲಿ 60 ಮಾವಿನಹಣ್ಣುಗಳಿದ್ದವು. ಬಿರುಗಾಳಿಗೆ 24 ಹಣ್ಣುಗಳು ಉದುರಿದವು. ಮರದಲ್ಲಿ ಉಳಿದ ಹಣ್ಣುಗಳೆಷ್ಟು?',
          options: [
            { id: 'a', textEn: '36', textKn: '36', isCorrect: true },
            { id: 'b', textEn: '46', textKn: '46', isCorrect: false },
            { id: 'c', textEn: '34', textKn: '34', isCorrect: false },
            { id: 'd', textEn: '44', textKn: '44', isCorrect: false },
          ],
          hintEn: 'Subtract the fallen mangoes from the initial total on the tree.',
          hintKn: 'ಒಟ್ಟು ಹಣ್ಣುಗಳ ಸಂಖ್ಯೆಯಿಂದ ಉದುರಿದ ಹಣ್ಣುಗಳ ಸಂಖ್ಯೆಯನ್ನು ಕಳೆಯಿರಿ.',
          explanationEn: '60 - 24 = 36 mangoes remaining on the tree.',
          explanationKn: '60 - 24 = 36 ಮಾವಿನ ಹಣ್ಣುಗಳು ಮರದಲ್ಲಿ ಉಳಿದಿವೆ.',
        }
      );
      for (let i = 603; i <= 630; i++) {
        list.push(generateProceduralQuestion('subtraction', i));
      }
      break;

    case 'multiplication':
      list.push(
        {
          id: 701,
          categoryPillEn: 'MULTIPLICATION TABLES',
          categoryPillKn: 'ಮಗ್ಗಿಗಳು',
          questionEn: '9 × 6 = ?',
          questionKn: '9 × 6 = ?',
          options: [
            { id: 'a', textEn: '54', textKn: '54', isCorrect: true },
            { id: 'b', textEn: '56', textKn: '56', isCorrect: false },
            { id: 'c', textEn: '63', textKn: '63', isCorrect: false },
            { id: 'd', textEn: '45', textKn: '45', isCorrect: false },
          ],
          hintEn: '9 multiplied by 6.',
          hintKn: '9 ನ್ನು 6 ಬಾರಿ ಕೂಡಿಸಿದಾಗ 54.',
          explanationEn: '9 × 6 = 54.',
          explanationKn: '9 × 6 = 54 ಆಗಿದೆ.',
        },
        {
          id: 702,
          categoryPillEn: 'REPEATED ADDITION',
          categoryPillKn: 'ಪುನರಾವರ್ತಿತ ಸಂಕಲನ',
          questionEn: '7 + 7 + 7 + 7 is the same as:',
          questionKn: '7 + 7 + 7 + 7 ಎಂಬುದು ಯಾವುದಕ್ಕೆ ಸಮ?',
          options: [
            { id: 'a', textEn: '7 × 4', textKn: '7 × 4', isCorrect: true },
            { id: 'b', textEn: '7 × 3', textKn: '7 × 3', isCorrect: false },
            { id: 'c', textEn: '7 + 4', textKn: '7 + 4', isCorrect: false },
            { id: 'd', textEn: '4 × 4', textKn: '4 × 4', isCorrect: false },
          ],
          hintEn: '7 is added 4 times.',
          hintKn: '7 ನ್ನು 4 ಬಾರಿ ಕೂಡಿಸಲಾಗಿದೆ.',
          explanationEn: '4 groups of 7 = 7 × 4 = 28.',
          explanationKn: '7 × 4 = 28.',
        }
      );
      for (let i = 703; i <= 730; i++) {
        list.push(generateProceduralQuestion('multiplication', i));
      }
      break;

    case 'division':
      list.push(
        {
          id: 801,
          categoryPillEn: 'EQUAL SHARING',
          categoryPillKn: 'ಸಮಾನ ಹಂಚಿಕೆ',
          questionEn: '42 ÷ 6 = ?',
          questionKn: '42 ÷ 6 = ?',
          options: [
            { id: 'a', textEn: '6', textKn: '6', isCorrect: false },
            { id: 'b', textEn: '7', textKn: '7', isCorrect: true },
            { id: 'c', textEn: '8', textKn: '8', isCorrect: false },
            { id: 'd', textEn: '9', textKn: '9', isCorrect: false },
          ],
          hintEn: '6 × ? = 42.',
          hintKn: '6 × 7 = 42.',
          explanationEn: '42 ÷ 6 = 7.',
          explanationKn: '42 ÷ 6 = 7 ಆಗಿದೆ.',
        },
        {
          id: 802,
          categoryPillEn: 'STORY DIVISION',
          categoryPillKn: 'ಕಥಾರೂಪದ ಭಾಗಾಕಾರ',
          questionEn: 'A teacher distributed 36 pencils equally among 4 students. How many pencils does each student get?',
          questionKn: 'ಶಿಕ್ಷಕರು 36 ಪೆನ್ಸಿಲ್‌ಗಳನ್ನು 4 ಮಕ್ಕಳಿಗೆ ಸಮನಾಗಿ ಹಂಚಿದರೆ, ಪ್ರತಿಯೊಬ್ಬರಿಗೆ ಸಿಗುವ ಪೆನ್ಸಿಲ್‌ಗಳು ಎಷ್ಟು?',
          options: [
            { id: 'a', textEn: '8', textKn: '8', isCorrect: false },
            { id: 'b', textEn: '9', textKn: '9', isCorrect: true },
            { id: 'c', textEn: '7', textKn: '7', isCorrect: false },
            { id: 'd', textEn: '10', textKn: '10', isCorrect: false },
          ],
          hintEn: '36 ÷ 4 = ?',
          hintKn: '36 ÷ 4 = 9.',
          explanationEn: '36 ÷ 4 = 9 pencils each.',
          explanationKn: 'ಪ್ರತಿಯೊಬ್ಬರಿಗೆ 9 ಪೆನ್ಸಿಲ್‌ಗಳು ಸಿಗುತ್ತವೆ.',
        }
      );
      for (let i = 803; i <= 830; i++) {
        list.push(generateProceduralQuestion('division', i));
      }
      break;

    case 'shapes_2d':
      list.push(
        {
          id: 1001,
          categoryPillEn: 'TRIANGLE PROPERTIES',
          categoryPillKn: 'ತ್ರಿಭುಜದ ಲಕ್ಷಣಗಳು',
          questionEn: 'How many sides and vertices does a Triangle have?',
          questionKn: 'ತ್ರಿಭುಜಕ್ಕೆ ಎಷ್ಟು ಬಾಹುಗಳು ಮತ್ತು ಶೃಂಗಗಳು (ಮೂಲೆಗಳು) ಇರುತ್ತವೆ?',
          options: [
            { id: 'a', textEn: '3 sides, 3 vertices', textKn: '3 ಬಾಹುಗಳು, 3 ಶೃಂಗಗಳು', isCorrect: true },
            { id: 'b', textEn: '4 sides, 4 vertices', textKn: '4 ಬಾಹುಗಳು, 4 ಶೃಂಗಗಳು', isCorrect: false },
            { id: 'c', textEn: '0 sides, 0 vertices', textKn: '0 ಬಾಹುಗಳು, 0 ಶೃಂಗಗಳು', isCorrect: false },
            { id: 'd', textEn: '5 sides, 5 vertices', textKn: '5 ಬಾಹುಗಳು, 5 ಶೃಂಗಗಳು', isCorrect: false },
          ],
          hintEn: 'Tri = 3.',
          hintKn: 'ತ್ರಿಭುಜಕ್ಕೆ 3 ಮೂಲೆಗಳು ಮತ್ತು 3 ಬಾಹುಗಳಿರುತ್ತವೆ.',
          explanationEn: 'A triangle has 3 sides and 3 corners.',
          explanationKn: 'ತ್ರಿಭುಜಕ್ಕೆ 3 ಬಾಹುಗಳು ಮತ್ತು 3 ಮೂಲೆಗಳಿವೆ.',
        },
        {
          id: 1002,
          categoryPillEn: 'SQUARE PROPERTIES',
          categoryPillKn: 'ಚೌಕದ ಲಕ್ಷಣಗಳು',
          questionEn: 'Which shape has all 4 equal sides and 4 corners?',
          questionKn: 'ಎಲ್ಲಾ 4 ಬಾಹುಗಳು ಸಮನಾಗಿರುವ 2D ಆಕಾರ ಯಾವುದು?',
          options: [
            { id: 'a', textEn: 'Square', textKn: 'ಚೌಕ', isCorrect: true },
            { id: 'b', textEn: 'Circle', textKn: 'ವೃತ್ತ', isCorrect: false },
            { id: 'c', textEn: 'Triangle', textKn: 'ತ್ರಿಭುಜ', isCorrect: false },
            { id: 'd', textEn: 'Rectangle', textKn: 'ಆಯತ', isCorrect: false },
          ],
          hintEn: 'All 4 sides are equal in length.',
          hintKn: 'ಚೌಕದ 4 ಬಾಹುಗಳು ಸಮ.',
          explanationEn: 'A square has 4 equal straight sides.',
          explanationKn: 'ಚೌಕದ ಎಲ್ಲಾ 4 ಬಾಹುಗಳು ಸಮನಾಗಿರುತ್ತವೆ.',
        },
        {
          id: 1003,
          categoryPillEn: 'CIRCLE PROPERTIES',
          categoryPillKn: 'ವೃತ್ತದ ಲಕ್ಷಣಗಳು',
          questionEn: 'How many corners (vertices) does a circle have?',
          questionKn: 'ವೃತ್ತಕ್ಕೆ ಎಷ್ಟು ಮೂಲೆಗಳು ಇರುತ್ತವೆ?',
          options: [
            { id: 'a', textEn: '0', textKn: '0 (ಶೂನ್ಯ)', isCorrect: true },
            { id: 'b', textEn: '1', textKn: '1', isCorrect: false },
            { id: 'c', textEn: '2', textKn: '2', isCorrect: false },
            { id: 'd', textEn: '4', textKn: '4', isCorrect: false },
          ],
          hintEn: 'Circle is curved with no corners.',
          hintKn: 'ವೃತ್ತವು ದುಂಡಾಗಿದ್ದು ಮೂಲೆಗಳಿರುವುದಿಲ್ಲ.',
          explanationEn: 'A circle has 0 corners.',
          explanationKn: 'ವೃತ್ತಕ್ಕೆ ಯಾವುದೇ ಮೂಲೆಗಳಿಲ್ಲ (0).',
        }
      );
      for (let i = 1004; i <= 1030; i++) {
        list.push({
          id: i,
          categoryPillEn: '2D GEOMETRY',
          categoryPillKn: '2D ರೇಖಾಗಣಿತ',
          questionEn: `Identify the property of 2D polygon with ${i % 3 === 0 ? '4 opposite equal sides (Rectangle)' : i % 2 === 0 ? '3 straight edges (Triangle)' : '4 equal sides (Square)'}.`,
          questionKn: `${i % 3 === 0 ? 'ಎದುರು ಬದುರು ಬಾಹುಗಳು ಸಮವಿರುವ ಆಕಾರ (ಆಯತ)' : i % 2 === 0 ? '3 ಬಾಹುಗಳಿರುವ ಆಕಾರ (ತ್ರಿಭುಜ)' : '4 ಸಮಬಾಹುಗಳಿರುವ ಆಕಾರ (ಚೌಕ)'}.`,
          options: [
            { id: 'a', textEn: i % 3 === 0 ? 'Rectangle' : i % 2 === 0 ? 'Triangle' : 'Square', textKn: i % 3 === 0 ? 'ಆಯತ' : i % 2 === 0 ? 'ತ್ರಿಭುಜ' : 'ಚೌಕ', isCorrect: true },
            { id: 'b', textEn: 'Circle', textKn: 'ವೃತ್ತ', isCorrect: false },
            { id: 'c', textEn: 'Oval', textKn: 'ಅಂಡಾಕಾರ', isCorrect: false },
            { id: 'd', textEn: 'Pentagon', textKn: 'ಪಂಚಭುಜ', isCorrect: false },
          ],
          hintEn: 'Look at the sides and vertices.',
          hintKn: 'ಬಾಹುಗಳು ಮತ್ತು ಮೂಲೆಗಳನ್ನು ಗಮನಿಸಿ.',
          explanationEn: 'Correct 2D shape identification.',
          explanationKn: 'ಸರಿಯಾದ 2D ಆಕಾರ ಗುರುತಿಸುವಿಕೆ.',
        });
      }
      break;

    case 'indian_money':
      list.push(
        {
          id: 1301,
          categoryPillEn: 'MAKING CHANGE',
          categoryPillKn: 'ಚಿಲ್ಲರೆ ಲೆಕ್ಕ',
          questionEn: '₹100 - ₹65 = ?',
          questionKn: '₹100 - ₹65 = ?',
          options: [
            { id: 'a', textEn: '₹45', textKn: '₹45', isCorrect: false },
            { id: 'b', textEn: '₹35', textKn: '₹35', isCorrect: true },
            { id: 'c', textEn: '₹25', textKn: '₹25', isCorrect: false },
            { id: 'd', textEn: '₹40', textKn: '₹40', isCorrect: false },
          ],
          hintEn: 'Subtract 65 from 100 to calculate the remaining balance.',
          hintKn: 'ಉಳಿಯುವ ಮೊತ್ತ ತಿಳಿಯಲು 100 ರಿಂದ 65 ನ್ನು ಕಳೆಯಿರಿ.',
          explanationEn: '₹100 - ₹65 = ₹35 remaining.',
          explanationKn: '₹100 ರಲ್ಲಿ ₹65 ಕಳೆದರೆ ₹35 ಉಳಿಯುತ್ತದೆ.',
        },
        {
          id: 1302,
          categoryPillEn: 'COIN COMBINATIONS',
          categoryPillKn: 'ನಾಣ್ಯಗಳ ಮೊತ್ತ',
          questionEn: 'How many ₹5 coins make ₹20?',
          questionKn: 'ಎಷ್ಟು ₹5 ರ ನಾಣ್ಯಗಳು ಸೇರಿದರೆ ₹20 ಆಗುತ್ತದೆ?',
          options: [
            { id: 'a', textEn: '4 coins', textKn: '4 ನಾಣ್ಯಗಳು', isCorrect: true },
            { id: 'b', textEn: '5 coins', textKn: '5 ನಾಣ್ಯಗಳು', isCorrect: false },
            { id: 'c', textEn: '3 coins', textKn: '3 ನಾಣ್ಯಗಳು', isCorrect: false },
            { id: 'd', textEn: '10 coins', textKn: '10 ನಾಣ್ಯಗಳು', isCorrect: false },
          ],
          hintEn: 'Count in steps of ₹5 (5, 10, 15, 20...) or divide 20 by 5.',
          hintKn: '₹5 ರಂತೆ ಎಣಿಸಿ (5, 10, 15, 20...) ಅಥವಾ 20 ನ್ನು 5 ರಿಂದ ಭಾಗಿಸಿ.',
          explanationEn: '20 ÷ 5 = 4 coins. 4 × ₹5 = ₹20.',
          explanationKn: '20 ÷ 5 = 4 ನಾಣ್ಯಗಳು. 4 × ₹5 = ₹20 ಆಗಿದೆ.',
        }
      );
      for (let i = 1303; i <= 1330; i++) {
        list.push(generateProceduralQuestion('indian_money', i));
      }
      break;

    case 'clock_time':
      list.push(
        {
          id: 1401,
          categoryPillEn: 'CLOCK & TIME',
          categoryPillKn: 'ಗಡಿಯಾರ ಮತ್ತು ಸಮಯ',
          questionEn: 'Hour Hand at 7, Minute Hand at 12. What is the time?',
          questionKn: 'ಗಂಟೆ ಮುಳ್ಳು 7, ನಿಮಿಷದ ಮುಳ್ಳು 12 ರ ಮೇಲಿದೆ. ಸಮಯ ಎಷ್ಟು?',
          options: [
            { id: 'a', textEn: '7:00', textKn: '7:00', isCorrect: true },
            { id: 'b', textEn: '12:07', textKn: '12:07', isCorrect: false },
            { id: 'c', textEn: '7:12', textKn: '7:12', isCorrect: false },
            { id: 'd', textEn: '12:35', textKn: '12:35', isCorrect: false },
          ],
          hintEn: 'Minute hand at 12 = exact hour.',
          hintKn: 'ನಿಮಿಷದ ಮುಳ್ಳು 12 ರ ಮೇಲಿದ್ದಾಗ ಸರಿಯಾದ ಗಂಟೆ.',
          explanationEn: 'The time is 7:00 sharp.',
          explanationKn: 'ಸಮಯ ಸರಿಯಾಗಿ 7:00 ಗಂಟೆ.',
        }
      );
      for (let i = 1402; i <= 1430; i++) {
        list.push(generateProceduralQuestion('clock_time', i));
      }
      break;

    default:
      // Fallback generator for other topics: generate 25+ dynamic variations
      for (let i = 1; i <= 28; i++) {
        list.push(generateProceduralQuestion(topicId, i * 100 + i));
      }
      break;
  }

  return list;
}

// Master selector for worksheet generator
export function getWorksheetQuestions(
  topicId: string,
  count: number,
  mode: 'random' | 'selected' = 'random',
  selectedIds?: number[]
): TopicQuestion[] {
  const bank = generateCuratedQuestions(topicId);

  if (mode === 'selected' && selectedIds && selectedIds.length > 0) {
    const chosen = bank.filter((q) => selectedIds.includes(q.id));
    if (chosen.length > 0) return chosen;
  }

  // If count is less than or equal to bank length, take shuffled slice
  if (count <= bank.length) {
    return shuffleArray(bank).slice(0, count);
  }

  // If count exceeds bank, generate additional fresh procedural questions
  const result = [...bank];
  let nextId = 9000;
  while (result.length < count) {
    result.push(generateProceduralQuestion(topicId, nextId++));
  }
  return shuffleArray(result);
}
