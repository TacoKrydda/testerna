import { useState } from "react";
import MainMenu from "./components/MainMenu";
import Game from "./components/Game";
import HighscorePage from "./components/HighscorePage";
import { DEFAULT_DIFFICULTY } from "./constants/game";
import type { Difficulty } from "./types/game";
import type { Screen } from "./types/screen";
import "./App.css";

export default function App() {
  const [screen, setScreen] = useState<Screen>("menu");
  const [difficulty, setDifficulty] = useState<Difficulty>(DEFAULT_DIFFICULTY);

  const goToMenu = () => setScreen("menu");

  switch (screen) {
    case "menu":
      return (
        <MainMenu
          difficulty={difficulty}
          onChangeDifficulty={setDifficulty}
          onStart={() => setScreen("game")}
          onHighscore={() => setScreen("highscore")}
        />
      );
    case "game":
      return <Game difficulty={difficulty} onExit={goToMenu} />;
    case "highscore":
      return <HighscorePage initialDifficulty={difficulty} onBack={goToMenu} />;
  }
}
