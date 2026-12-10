export const lessons = [
  { title: 'Home row', detail: 'Find your starting position and learn the home keys.', keys: 'ASDF · JKL;', text: ['asdf jkl; fads all fall', 'jkl; asdf dad adds salad', 'fads flask lass; dad asks'] },
  { title: 'Top row', detail: 'Reach up for new letters, then return to the home row.', keys: 'QWERTYUIOP', text: ['quiet water flows past the old road', 'we write a story to share with you', 'a quilt of yellow stars filled the sky'] },
  { title: 'Bottom row', detail: 'Use the full alphabet in familiar words and phrases.', keys: 'ZXCVBNM', text: ['five brave zebras jumped next to the fence', 'mix cold water with fresh lemon juice', 'pack my box with five dozen bright ribbons'] },
  { title: 'Everyday typing', detail: 'Practice Shift, numbers, and punctuation in sentences.', keys: 'SHIFT · 0–9', text: ['On Friday, meet me at 4:15 near Gate 2.', 'Add 3 apples, 2 lemons, and 1 bag of rice.', 'Did Nina send the report? Check page 7.'] },
  { title: 'Advanced fluency', detail: 'Build rhythm through longer sentences and tricky symbols.', keys: 'SYMBOLS · PROSE', text: ['Draft updated (v2.1): review sections 4–6 before 9:30 AM.', 'Budget update: supplies cost $42.50, including a 5% fee.', 'The total rose by 12%; check the note marked #3 before Monday.'] }
];

const passages = [
  'The city was still quiet when the first bus crossed the bridge. A baker opened the front door and set a tray of fresh rolls beside the window. Across the street, a cyclist stopped to check the map before turning toward the park.',
  'We followed a narrow trail along the edge of the lake. After a steady climb, the trees opened onto a wide hill where we could see sunlight moving across the water. Everyone paused there for a moment before we continued down the other side.',
  'I left the library just as the rain began. People gathered beneath the awning, holding books and bags close to their coats. When the clouds cleared, a small crowd walked back into the square and the vendors began to set out their carts.',
  'Maya keeps a notebook near the kitchen window. Each afternoon she writes about a small thing she noticed on her walk, such as a leaf on the steps or the sound of a train beyond the houses. Over time, the pages fill with details she might otherwise forget.',
  'A boat drifted slowly past the harbor wall while the crew folded a blue sail. Along the dock, two friends checked a list of supplies and carried the last wooden crate aboard. They planned to leave with the morning tide.'
];

export function benchmarkText(offset, duration) {
  return Array.from({ length: Math.ceil(duration / 10) + 6 }, (_, index) =>
    passages[(offset + index) % passages.length]).join(' ');
}

export function lessonText(index, completed) {
  const { text } = lessons[index];
  return [text[completed % text.length], text[(completed + 1) % text.length]].join(' ');
}

const wordBank = ('all salad flask fall ask desk glad father the then other there with thought through rhythm right bright light write quick quiet question river rain train tree street strong spring fresh flower little letter better water under wonder never move have view every brave above clever box next extra example jump enjoy join fuzzy maze zero size young yesterday yellow window together friend park market city bicycle music morning notebook garden quiet enough change place space speech coffee book smooth school moon clean clear cloud hand found sound round brown down night flight might read ready ease near earn happy puppy summer small still visit voice choice picture sentence simple people paper pepper speed deep sleep start stand finish first few new news keyboard').split(' ');

export function reviewText(target, offset = 0) {
  const words = wordBank.filter(word => word.includes(target.toLowerCase()));
  if (!words.length) return Array.from({ length: 10 }, (_, index) =>
    index % 2 ? target + target : target).join(' ');
  return Array.from({ length: 14 }, (_, index) => words[(index + offset) % words.length]).join(' ');
}

export const placementText = 'Jules packed five boxes for the quiet train. At 7:45, Max asked, "Did we bring $12 for lunch?"';

export function transferText(target, offset) {
  const sentences = [...passages, ...lessons.slice(3).flatMap(lesson => lesson.text)]
    .flatMap(passage => passage.match(/[^.!?]+[.!?]?/g) ?? [])
    .map(sentence => sentence.trim())
    .filter(sentence => sentence.toLowerCase().includes(target));
  if (!sentences.length) return null;
  return sentences[offset % sentences.length];
}
