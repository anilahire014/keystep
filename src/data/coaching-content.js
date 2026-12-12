import { lessons, reviewText } from './content.js';

export const practicePaths = {
  everyday: {
    title: 'Everyday typing',
    detail: 'Build accuracy with messages, lists, and short notes.',
    passages: [
      'Pick up oats, apples, and fresh bread on the way home. If the shop is closed, check the market near the station.',
      'I moved our walk to Saturday morning. Bring a bottle of water, and meet me by the park gate at 9:15.',
      'The library will hold the book until Friday. Take your card and return the two books you borrowed last week.'
    ],
    frames: [
      (a, b) => `The note lists "${a}" and "${b}" among the words to review.`,
      (a, b) => `On the way home, read "${a}" and "${b}" from the practice list.`,
      (a, b) => `A friend wrote down "${a}" and "${b}" for today's warm-up.`,
      (a, b) => `Before dinner, compare "${a}" with "${b}" on your list.`,
      (a, b) => `Save "${a}" and "${b}" for another round of practice.`,
      (a, b) => `The reminder includes "${a}" first and "${b}" later.`
    ]
  },
  office: {
    title: 'Office work',
    detail: 'Practice emails, schedules, figures, and punctuation used at work.',
    passages: [
      'Subject: Friday shipment. Please confirm that 14 orders are ready by 11:30 AM and send the updated inventory report before lunch.',
      'Team update: Room 204 is booked from 2:00 to 3:15. Bring the draft budget, the revised agenda, and last month\'s notes.',
      'Invoice #408 totals $275.60. Match the payment to the correct customer record, then file the receipt under June.'
    ],
    frames: [
      (a, b) => `The draft email mentions "${a}" and "${b}" in the subject notes.`,
      (a, b) => `Add "${a}" and "${b}" to the review sheet before 10:30.`,
      (a, b) => `The team compared "${a}" with "${b}" during the 2 PM meeting.`,
      (a, b) => `In the new report, replace the tags "${a}" and "${b}".`,
      (a, b) => `Send the revised entries for "${a}" and "${b}" on Friday.`,
      (a, b) => `Archive the notes containing "${a}" and "${b}" in folder #4.`
    ]
  },
  jobs: {
    title: 'Job-test preparation',
    detail: 'Practice formal passages and take a one-minute test at your target speed.',
    passages: [],
    frames: [
      (a, b) => `The sample passage includes "${a}" and "${b}" near the beginning.`,
      (a, b) => `Candidates may see "${a}" and "${b}" in the next practice task.`,
      (a, b) => `In the final round, review "${a}" and "${b}" before the test.`,
      (a, b) => `The assessment places "${a}" before "${b}" in the sample list.`,
      (a, b) => `The next exercise checks how accurately you type "${a}" and "${b}".`,
      (a, b) => `Record the results for "${a}" and "${b}" after the one-minute test.`
    ]
  }
};

const vocabulary = [...new Set(
  [...lessons.flatMap(lesson => lesson.text), ...Object.values(practicePaths).flatMap(path => path.passages)]
    .flatMap(line => line.toLowerCase().match(/[a-z]+/g) ?? [])
)];

export function supportsCoaching(target) {
  return /^[a-z]{1,2}$/.test(target) && vocabulary.some(word => word.includes(target));
}

export function coachedText(run, phase) {
  if (phase === 'drill') return reviewText(run.target, run.seed);
  const words = vocabulary.filter(word => word.includes(run.target));
  const { frames } = practicePaths[run.path];
  const offset = phase === 'baseline' ? 0 : 3;
  return frames.slice(offset, offset + 3).map((frame, index) => {
    const cursor = run.seed + 2 * (offset + index);
    return frame(words[cursor % words.length], words[(cursor + 1) % words.length]);
  }).join(' ');
}

export function pathPassage(path, offset) {
  const { passages } = practicePaths[path];
  return passages[offset % passages.length];
}
