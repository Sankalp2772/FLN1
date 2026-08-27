import { TopicQuestion } from './topicsData';
import { Language } from '../types';

// Helper to shuffle arrays
export function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Random integer inclusive
export function getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Procedural question generators for infinite fresh math questions
export function generateProceduralQuestion(topicId: string, id: number): TopicQuestion {
  switch (topicId) {
    case 'addition': {
      const a = getRandomInt(12, 88);
      const b = getRandomInt(11, 89);
      const correct = a + b;
      const wrongs = new Set<number>();
      while (wrongs.size < 3) {
        const offset = getRandomInt(-10, 10);
        const w = correct + (offset === 0 ? 2 : offset);
        if (w > 0 && w !== correct) wrongs.add(w);
      }
      const opts = shuffleArray([
        { id: 'a', textEn: `${correct}`, textKn: `${correct}`, isCorrect: true },
        ...Array.from(wrongs).map((w, idx) => ({
          id: `opt_${idx}`,
          textEn: `${w}`,
          textKn: `${w}`,
          isCorrect: false,
        })),
      ]);
      return {
        id,
        categoryPillEn: 'ADDITION (+)',
        categoryPillKn: 'ಸಂಕಲನ (+)',
        questionEn: `Calculate the sum: ${a} + ${b} = ?`,
        questionKn: `ಮೊತ್ತವನ್ನು ಲೆಕ್ಕ ಮಾಡಿ: ${a} + ${b} = ?`,
        options: opts,
        hintEn: 'Add the units first, then add the tens (carrying over 1 ten if units sum ≥ 10).',
        hintKn: 'ಮೊದಲು ಬಿಡಿ ಸ್ಥಾನಗಳನ್ನು ಕೂಡಿ, ನಂತರ ಹತ್ತರ ಸ್ಥಾನಗಳನ್ನು ಕೂಡಿರಿ (ಅಗತ್ಯವಿದ್ದರೆ ದಶಕ ತನ್ನಿ).',
        explanationEn: `${a} + ${b} = ${correct}.`,
        explanationKn: `${a} + ${b} = ${correct} ಆಗಿದೆ.`,
      };
    }
    case 'subtraction': {
      const a = getRandomInt(35, 99);
      const b = getRandomInt(12, a - 1);
      const correct = a - b;
      const wrongs = new Set<number>();
      while (wrongs.size < 3) {
        const offset = getRandomInt(-8, 8);
        const w = correct + (offset === 0 ? 3 : offset);
        if (w >= 0 && w !== correct) wrongs.add(w);
      }
      const opts = shuffleArray([
        { id: 'a', textEn: `${correct}`, textKn: `${correct}`, isCorrect: true },
        ...Array.from(wrongs).map((w, idx) => ({
          id: `opt_${idx}`,
          textEn: `${w}`,
          textKn: `${w}`,
          isCorrect: false,
        })),
      ]);
      return {
        id,
        categoryPillEn: 'SUBTRACTION (-)',
        categoryPillKn: 'ವ್ಯವಕಲನ (-)',
        questionEn: `Find the difference: ${a} - ${b} = ?`,
        questionKn: `ವ್ಯತ್ಯಾಸವನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ: ${a} - ${b} = ?`,
        options: opts,
        hintEn: 'Subtract units first (borrow 1 ten if the top digit is smaller), then subtract tens.',
        hintKn: 'ಮೊದಲು ಬಿಡಿ ಸ್ಥಾನಗಳನ್ನು ಕಳೆಯಿರಿ (ಅಗತ್ಯವಿದ್ದರೆ ಹತ್ತರ ಸ್ಥಾನದಿಂದ 1 ದಶಕ ಪಡೆಯಿರಿ), ನಂತರ ಹತ್ತರ ಸ್ಥಾನ ಕಳೆಯಿರಿ.',
        explanationEn: `${a} - ${b} = ${correct}.`,
        explanationKn: `${a} - ${b} = ${correct} ಆಗಿದೆ.`,
      };
    }
    case 'multiplication': {
      const a = getRandomInt(3, 12);
      const b = getRandomInt(3, 12);
      const correct = a * b;
      const wrongs = new Set<number>();
      while (wrongs.size < 3) {
        const offset = getRandomInt(-5, 5);
        const w = correct + (offset === 0 ? 4 : offset);
        if (w > 0 && w !== correct) wrongs.add(w);
      }
      const opts = shuffleArray([
        { id: 'a', textEn: `${correct}`, textKn: `${correct}`, isCorrect: true },
        ...Array.from(wrongs).map((w, idx) => ({
          id: `opt_${idx}`,
          textEn: `${w}`,
          textKn: `${w}`,
          isCorrect: false,
        })),
      ]);
      return {
        id,
        categoryPillEn: 'MULTIPLICATION (×)',
        categoryPillKn: 'ಗುಣಾಕಾರ (×)',
        questionEn: `Multiply: ${a} × ${b} = ?`,
        questionKn: `ಗುಣಿಸಿ: ${a} × ${b} = ?`,
        options: opts,
        hintEn: 'Multiplication represents repeated addition of equal groups.',
        hintKn: 'ಗುಣಾಕಾರವೆಂದರೆ ಸಮಾನ ಗುಂಪುಗಳ ಪುನರಾವರ್ತಿತ ಸಂಕಲನ.',
        explanationEn: `${a} × ${b} = ${correct}.`,
        explanationKn: `${a} × ${b} = ${correct} ಆಗಿದೆ.`,
      };
    }
    case 'division': {
      const divisor = getRandomInt(2, 9);
      const quotient = getRandomInt(3, 12);
      const dividend = divisor * quotient;
      const correct = quotient;
      const wrongs = new Set<number>();
      while (wrongs.size < 3) {
        const offset = getRandomInt(-3, 3);
        const w = correct + (offset === 0 ? 2 : offset);
        if (w > 0 && w !== correct) wrongs.add(w);
      }
      const opts = shuffleArray([
        { id: 'a', textEn: `${correct}`, textKn: `${correct}`, isCorrect: true },
        ...Array.from(wrongs).map((w, idx) => ({
          id: `opt_${idx}`,
          textEn: `${w}`,
          textKn: `${w}`,
          isCorrect: false,
        })),
      ]);
      return {
        id,
        categoryPillEn: 'DIVISION (÷)',
        categoryPillKn: 'ಭಾಗಾಕಾರ (÷)',
        questionEn: `Divide: ${dividend} ÷ ${divisor} = ?`,
        questionKn: `ಭಾಗಿಸಿ: ${dividend} ÷ ${divisor} = ?`,
        options: opts,
        hintEn: 'Think: which number multiplied by the divisor gives this dividend?',
        hintKn: 'ಭಾಜಕದಿಂದ ಯಾವ ಸಂಖ್ಯೆಯನ್ನು ಗುಣಿಸಿದರೆ ಈ ಭಾಜ್ಯ ಬರುತ್ತದೆ ಎಂದು ಯೋಚಿಸಿ.',
        explanationEn: `${dividend} ÷ ${divisor} = ${correct}.`,
        explanationKn: `${dividend} ÷ ${divisor} = ${correct} ಆಗಿದೆ.`,
      };
    }
    case 'number_basics': {
      const type = getRandomInt(1, 3);
      if (type === 1) {
        const num = getRandomInt(15, 95);
        const between = num + 1;
        const next = num + 2;
        const wrongs = [num - 1, num + 3, num + 5].filter((w) => w !== between);
        const opts = shuffleArray([
          { id: 'a', textEn: `${between}`, textKn: `${between}`, isCorrect: true },
          ...wrongs.slice(0, 3).map((w, i) => ({ id: `w_${i}`, textEn: `${w}`, textKn: `${w}`, isCorrect: false })),
        ]);
        return {
          id,
          categoryPillEn: 'BETWEEN NUMBER',
          categoryPillKn: 'ನಡುವಿನ ಸಂಖ್ಯೆ',
          questionEn: `What number comes between ${num} and ${next}?\n${num} , ____ , ${next}`,
          questionKn: `${num} ಮತ್ತು ${next} ರ ನಡುವೆ ಬರುವ ಸಂಖ್ಯೆ ಯಾವುದು?\n${num} , ____ , ${next}`,
          options: opts,
          hintEn: 'Count forward by 1 from the first number.',
          hintKn: 'ಮೊದಲ ಸಂಖ್ಯೆಯಿಂದ 1 ಸಂಖ್ಯೆಯನ್ನು ಮುಂದೆ ಎಣಿಸಿ.',
          explanationEn: `${between} is between ${num} and ${next}.`,
          explanationKn: `${num} ಮತ್ತು ${next} ನಡುವೆ ${between} ಬರುತ್ತದೆ.`,
        };
      } else if (type === 2) {
        const num = getRandomInt(20, 99);
        const before = num - 1;
        const opts = shuffleArray([
          { id: 'a', textEn: `${before}`, textKn: `${before}`, isCorrect: true },
          { id: 'b', textEn: `${num + 1}`, textKn: `${num + 1}`, isCorrect: false },
          { id: 'c', textEn: `${num + 10}`, textKn: `${num + 10}`, isCorrect: false },
          { id: 'd', textEn: `${num - 10}`, textKn: `${num - 10}`, isCorrect: false },
        ]);
        return {
          id,
          categoryPillEn: 'BEFORE NUMBER',
          categoryPillKn: 'ಹಿಂದಿನ ಸಂಖ್ಯೆ',
          questionEn: `What number comes immediately before ${num}?`,
          questionKn: `${num} ರ ತಕ್ಷಣ ಹಿಂದಿನ ಸಂಖ್ಯೆ ಯಾವುದು?`,
          options: opts,
          hintEn: 'Subtract 1 from the number to find its predecessor.',
          hintKn: 'ಹಿಂದಿನ ಸಂಖ್ಯೆಯನ್ನು ಕಂಡುಹಿಡಿಯಲು ಸಂಖ್ಯೆಯಿಂದ 1 ನ್ನು ಕಳೆಯಿರಿ.',
          explanationEn: `${before} is the predecessor of ${num} (${num} - 1 = ${before}).`,
          explanationKn: `${num} ರ ಹಿಂದಿನ ಸಂಖ್ಯೆ ${before} ಆಗಿದೆ (${num} - 1 = ${before}).`,
        };
      } else {
        const num = getRandomInt(10, 89);
        const after = num + 1;
        const opts = shuffleArray([
          { id: 'a', textEn: `${after}`, textKn: `${after}`, isCorrect: true },
          { id: 'b', textEn: `${num - 1}`, textKn: `${num - 1}`, isCorrect: false },
          { id: 'c', textEn: `${num + 2}`, textKn: `${num + 2}`, isCorrect: false },
          { id: 'd', textEn: `${num + 10}`, textKn: `${num + 10}`, isCorrect: false },
        ]);
        return {
          id,
          categoryPillEn: 'AFTER NUMBER',
          categoryPillKn: 'ಮುಂದಿನ ಸಂಖ್ಯೆ',
          questionEn: `What number comes immediately after ${num}?`,
          questionKn: `${num} ರ ತಕ್ಷಣ ಮುಂದಿನ ಸಂಖ್ಯೆ ಯಾವುದು?`,
          options: opts,
          hintEn: 'Add 1 to the number to find its successor.',
          hintKn: 'ಮುಂದಿನ ಸಂಖ್ಯೆಯನ್ನು ಕಂಡುಹಿಡಿಯಲು ಸಂಖ್ಯೆಗೆ 1 ನ್ನು ಸೇರಿಸಿ.',
          explanationEn: `${after} is the successor of ${num} (${num} + 1 = ${after}).`,
          explanationKn: `${num} ರ ಮುಂದಿನ ಸಂಖ್ಯೆ ${after} ಆಗಿದೆ (${num} + 1 = ${after}).`,
        };
      }
    }
    case 'number_comparison': {
      const a = getRandomInt(20, 99);
      let b = getRandomInt(20, 99);
      if (Math.random() < 0.2) b = a;
      const symbol = a > b ? '>' : a < b ? '<' : '=';
      const symbolKn = a > b ? 'ದೊಡ್ಡದು (>)' : a < b ? 'ಚಿಕ್ಕದು (<)' : 'ಸಮ (=)';
      const opts = shuffleArray([
        { id: 'a', textEn: '>', textKn: '>', isCorrect: symbol === '>' },
        { id: 'b', textEn: '<', textKn: '<', isCorrect: symbol === '<' },
        { id: 'c', textEn: '=', textKn: '=', isCorrect: symbol === '=' },
        { id: 'd', textEn: '+', textKn: '+', isCorrect: false },
      ]);
      return {
        id,
        categoryPillEn: 'COMPARISON SYMBOL',
        categoryPillKn: 'ಹೋಲಿಕೆ ಚಿಹ್ನೆ',
        questionEn: `Choose the correct comparison symbol: ${a} [ ? ] ${b}`,
        questionKn: `ಸರಿಯಾದ ಹೋಲಿಕೆ ಚಿಹ್ನೆಯನ್ನು ಆಯ್ಕೆ ಮಾಡಿ: ${a} [ ? ] ${b}`,
        options: opts,
        hintEn: 'Compare the tens place first; the open mouth of > or < points to the larger number.',
        hintKn: 'ಮೊದಲು ಹತ್ತರ ಸ್ಥಾನಗಳನ್ನು ಹೋಲಿಕೆ ಮಾಡಿ; ಚಿಹ್ನೆಯ ತೆರೆದ ಬಾಯಿ ಯಾವಾಗಲೂ ದೊಡ್ಡ ಸಂಖ್ಯೆಯ ಕಡೆಗೆ ಇರುತ್ತದೆ.',
        explanationEn: `${a} is ${a > b ? 'greater than' : a < b ? 'less than' : 'equal to'} ${b} (${a} ${symbol} ${b}).`,
        explanationKn: `${a} ${symbol} ${b} (${symbolKn}).`,
      };
    }
    case 'indian_money': {
      const note = [50, 100, 200, 500][getRandomInt(0, 3)];
      const spent = getRandomInt(10, note - 5);
      const change = note - spent;
      const opts = shuffleArray([
        { id: 'a', textEn: `₹${change}`, textKn: `₹${change}`, isCorrect: true },
        { id: 'b', textEn: `₹${change + 10}`, textKn: `₹${change + 10}`, isCorrect: false },
        { id: 'c', textEn: `₹${change - 5 > 0 ? change - 5 : change + 15}`, textKn: `₹${change - 5 > 0 ? change - 5 : change + 15}`, isCorrect: false },
        { id: 'd', textEn: `₹${spent}`, textKn: `₹${spent}`, isCorrect: false },
      ]);
      return {
        id,
        categoryPillEn: 'MAKING CHANGE',
        categoryPillKn: 'ಚಿಲ್ಲರೆ ಲೆಕ್ಕಾಚಾರ',
        questionEn: `You gave a ₹${note} note and bought items worth ₹${spent}. How much change should you get back?`,
        questionKn: `ನೀವು ₹${note} ನೋಟು ನೀಡಿ ₹${spent} ಮೌಲ್ಯದ ವಸ್ತುಗಳನ್ನು ಕೊಂಡರೆ, ಉಳಿಯುವ ಚಿಲ್ಲರೆ ಹಣ ಎಷ್ಟು?`,
        options: opts,
        hintEn: 'Subtract the total amount spent from the note given to find your change.',
        hintKn: 'ನೀಡಿದ ಒಟ್ಟು ನೋಟಿನಿಂದ ಖರ್ಚಾದ ಮೊತ್ತವನ್ನು ಕಳೆದರೆ ಉಳಿಯುವ ಚಿಲ್ಲರೆ ಸಿಗುತ್ತದೆ.',
        explanationEn: `₹${note} - ₹${spent} = ₹${change}. You should receive ₹${change} change.`,
        explanationKn: `₹${note} - ₹${spent} = ₹${change}. ನಿಮಗೆ ₹${change} ಚಿಲ್ಲರೆ ಹಣ ಉಳಿಯುತ್ತದೆ.`,
      };
    }
    case 'clock_time': {
      const hour = getRandomInt(1, 12);
      const isHalf = Math.random() > 0.5;
      const timeStr = isHalf ? `${hour}:30` : `${hour}:00`;
      const timeDescEn = isHalf ? `Half past ${hour}` : `${hour} o'clock`;
      const timeDescKn = isHalf ? `${hour} ಗಂಟೆ 30 ನಿಮಿಷ (ಸಾಡೆ ${hour})` : `${hour}:00 ಗಂಟೆ`;
      const opts = shuffleArray([
        { id: 'a', textEn: timeStr, textKn: timeStr, isCorrect: true },
        { id: 'b', textEn: `${(hour % 12) + 1}:00`, textKn: `${(hour % 12) + 1}:00`, isCorrect: false },
        { id: 'c', textEn: `${hour}:15`, textKn: `${hour}:15`, isCorrect: false },
        { id: 'd', textEn: `12:${hour < 10 ? '0' + hour : hour}`, textKn: `12:${hour < 10 ? '0' + hour : hour}`, isCorrect: false },
      ]);
      return {
        id,
        categoryPillEn: 'READING CLOCK',
        categoryPillKn: 'ಗಡಿಯಾರ ಓದುವುದು',
        questionEn: `Hour hand is at ${hour} and Minute hand is at ${isHalf ? '6' : '12'}. What is the time?`,
        questionKn: `ಗಂಟೆಯ ಮುಳ್ಳು ${hour} ರ ಮೇಲೆ ಮತ್ತು ನಿಮಿಷದ ಮುಳ್ಳು ${isHalf ? '6' : '12'} ರ ಮೇಲಿದೆ. ಸಮಯ ಎಷ್ಟು?`,
        options: opts,
        hintEn: 'When the minute hand is at 12 it marks exact hour (:00), and at 6 it marks half past (:30).',
        hintKn: 'ನಿಮಿಷದ ಮುಳ್ಳು 12 ರಲ್ಲಿದ್ದರೆ ಪೂರ್ಣ ಗಂಟೆ (:00), 6 ರಲ್ಲಿದ್ದರೆ ಅರ್ಧ ಗಂಟೆ (:30).',
        explanationEn: `The time is ${timeStr} (${timeDescEn}).`,
        explanationKn: `ಸರಿಯಾದ ಸಮಯ ${timeStr} (${timeDescKn}).`,
      };
    }
    default: {
      // General mixed fallback
      return generateProceduralQuestion(['addition', 'subtraction', 'multiplication', 'division', 'number_basics', 'indian_money'][getRandomInt(0, 5)], id);
    }
  }
}
