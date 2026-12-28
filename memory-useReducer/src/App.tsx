import { useState } from "react";
import MainMenu from "./components/MainMenu";
import GameSetup from "./components/GameSetup";
import Game from "./components/Game";
import HighscorePage from "./components/HighscorePage";
import { DEFAULT_DIFFICULTY } from "./constants/game";
import type { Difficulty } from "./types/game";
import type { Screen } from "./types/screen";
import "./App.css";

export default function App() {
  const [screen, setScreen] = useState<Screen>("menu");
  const [difficulty, setDifficulty] = useState<Difficulty>(DEFAULT_DIFFICULTY);

  const goToMenu = () => {
    setScreen("menu");
  };

  const startGame = (difficulty: Difficulty) => {
    setDifficulty(difficulty);
    setScreen("game");
  };

  switch (screen) {
    case "menu":
      return (
        <MainMenu
          onStart={() => setScreen("difficulty")}
          onHighscore={() => setScreen("highscore")}
        />
      );

    case "difficulty":
      return <GameSetup onStart={startGame} onBack={goToMenu} />;

    case "game":
      return <Game difficulty={difficulty} onExit={goToMenu} />;

    case "highscore":
      return <HighscorePage onBack={goToMenu} />;
  }
}
