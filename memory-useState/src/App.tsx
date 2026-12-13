import MemoryBoard from "./components/MemoryBoard";
import { useMemoryState } from "./hooks/useMemoryState";
import "./App.css";
export default function App() {
  const game = useMemoryState();
  return (
    <div className="app">
      <MemoryBoard {...game} version="A" />
    </div>
  );
}
