type MainMenuProps = {
  onStart: () => void;
  onHighscore: () => void;
};

export default function MainMenu({ onStart, onHighscore }: MainMenuProps) {
  return (
    <main className="game main-menu">
      <h1>Memory</h1>
      <p>Välkommen till Memory</p>

      <div className="menu-actions">
        <button onClick={onStart}>Starta spel</button>

        <button onClick={onHighscore}>Highscore</button>
      </div>
    </main>
  );
}
