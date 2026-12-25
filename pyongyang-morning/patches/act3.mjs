export default [
  // Bora still has Pak's letter from act one.
  ['js/game3.js', `  thread: ['A loose thread'`, `  letter: ['A letter', () => 'It came back marked "no such sender". It is having a rest from being sent.'],\n  thread: ['A loose thread'`],
  // If Bora told Min-ho Pak's name in act two, they both use it. S.knows is set by js/shell.js.
  ['js/game3.js', `['The man on the bench. The one who gave you the string.',`, `[S.knows ? 'Uncle Pak. He gave you the string.' : 'The man on the bench. The one who gave you the string.',`],
  ['js/tasks3.js', `'“The string\\'s from the man on the bench. He said it was only good for one thing.”'`, `S.knows ? '“The string\\'s from Uncle Pak. He said it was only good for one thing.”' : '“The string\\'s from the man on the bench. He said it was only good for one thing.”'`],
  // Ri has been at it for twenty-six years in act five.
  ['js/game3.js', `for nineteen years`, `for twenty-six years`]
];
