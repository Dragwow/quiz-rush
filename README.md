# Quiz Rush

A quiz game for 1–4 players on one device. Players take turns answering questions.
Made with React and JavaScript.

## How to run

```bash
npm install
npm run dev
```

Then open the link shown in the terminal.

## How to play

1. Choose how many players (1–4) and type their names.
2. Choose a category (HTML, CSS, JavaScript or Mixed) and 3, 4 or 5 questions per player.
3. Each player answers one question at a time before the timer ends.
4. A correct answer gives 10 points. A wrong answer or no answer gives 0 points.
5. At the end you see the ranking and the winner. If players have the same highest score, they all win.
6. You can review all questions and answers, or start a new game.

## Main files

- `src/data/Questions.jsx` – all questions
- `src/entity/User.jsx` – the player class
- `src/logic/GameManager.jsx` – the game logic
- `src/screens/` – the game screens
- `src/components/` – small parts used on the screens (timer, scoreboard, answer button)
- `src/config.js` – settings (player colours, time per question, turn order)

## Add a question

Add this to the `questions` list in `src/data/Questions.jsx`:

```json
{
  "id": 61,
  "category": "HTML",
  "question": "Your question?",
  "answers": ["Answer A", "Answer B", "Answer C", "Answer D"],
  "correctAnswer": 2
}
```

`correctAnswer` is the position of the right answer in the list (0 = first, 3 = last).
