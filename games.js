
/* BADHASA GLOBAL-VIP GAME ENGINE */

const BGVGames = (() => {
  const catalog = [
    "Tap Challenge", "Memory Match", "Word Puzzle",
    "Number Puzzle", "Quick Math", "Color Match",
    "Snake Game", "Tic Tac Toe", "Rock Paper Scissors",
    "Guess Number", "Bubble Pop", "Puzzle Master",
    "Typing Challenge", "Quiz Game", "Chess",
    "Checkers", "Sudoku", "2048", "Car Racing",
    "Space Shooter", "Ball Jump", "Block Puzzle",
    "Fruit Match", "Find Difference", "Word Search",
    "Memory Cards", "Math Master", "Speed Test",
    "Reaction Test", "Maze Runner", "Color Switch",
    "Flappy Bird", "Brick Breaker", "Ping Pong",
    "Mini Golf", "Basketball", "Football Challenge",
    "Bowling", "Fishing Game", "Dino Run",
    "Treasure Hunt", "Jigsaw Puzzle", "Pattern Match",
    "Letter Game", "Trivia Challenge", "Logic Puzzle",
    "Shape Match", "Number Match", "Tower Stack",
    "Jumping Ball", "Tap Speed", "Hidden Objects",
    "Word Connect", "Classic Snake", "Sudoku Pro",
    "Brain Trainer", "Daily Quiz", "Lucky Wheel",
    "Spin Wheel", "Hamster Tap Tap"
  ];

  const games = catalog.map((name, index) => ({
    id: index + 1,
    name,
    score: 0,
    best: 0,
    level: 1,
    plays: 0
  }));

  let current = null;
  let round = null;

  function save() {
    try {
      localStorage.setItem("bgv_game_records", JSON.stringify(games));
    } catch (error) {
      console.warn("Could not save game records", error);
    }
  }

  function load() {
    try {
      const old = JSON.parse(
        localStorage.getItem("bgv_game_records") || "[]"
      );
      games.forEach(game => {
        const saved = old.find(item => item.id === game.id);
        if (saved) {
          game.score = Number(saved.score) || 0;
          game.best = Number(saved.best) || 0;
          game.level = Number(saved.level) || 1;
          game.plays = Number(saved.plays) || 0;
        }
      });
    } catch (error) {
      console.warn("Starting new game records");
    }
  }

  function start(id) {
    const game = games.find(item => item.id === Number(id));
    if (!game) return null;

    current = game;
    game.plays++;
    game.score = 0;
    round = null;
    save();

    return {
      id: game.id,
      name: game.name,
      score: game.score,
      best: game.best,
      level: game.level,
      plays: game.plays
    };
  }

  function addScore(amount) {
    if (!current) return null;

    const points = Math.max(
      0,
      Math.floor(Number(amount) || 0)
    );

    current.score += points;
    current.best = Math.max(current.best, current.score);
    current.level = Math.floor(current.best / 100) + 1;

    save();
    return status();
  }

  function status() {
    if (!current) return null;

    return {
      id: current.id,
      name: current.name,
      score: current.score,
      best: current.best,
      level: current.level,
      plays: current.plays
    };
  }

  function getAll() {
    return games.map(game => ({ ...game }));
  }

  function makeMathRound() {
    const a = 1 + Math.floor(Math.random() * 20);
    const b = 1 + Math.floor(Math.random() * 20);
    round = { type: "math", answer: a + b };
    return { question: `${a} + ${b} = ?` };
  }

  function makeGuessRound() {
    const answer = 1 + Math.floor(Math.random() * 10);
    round = { type: "guess", answer };
    return { question: "Guess a number from 1 to 10" };
  }

  function makeWordRound() {
    const words = ["APPLE", "TIGER", "PLANET", "SCHOOL"];
    const word = words[Math.floor(Math.random() * words.length)];
    round = { type: "word", answer: word };
    return { question: "Type this word: " + word };
  }

  function answer(value) {
    if (!current || !round) return { correct: false };

    const correct =
      String(value).trim().toUpperCase() ===
      String(round.answer).toUpperCase();

    round = null;

    if (correct) {
      addScore(10);
    }

    return {
      correct,
      status: status()
    };
  }

  function tap() {
    if (!current) return null;
    return addScore(1);
  }

  load();

  return {
    getAll,
    start,
    addScore,
    status,
    makeMathRound,
    makeGuessRound,
    makeWordRound,
    answer,
    tap
  };
})();

/* Example:
   BGVGames.start(4);
   BGVGames.makeMathRound();
   BGVGames.answer("20");
*/
