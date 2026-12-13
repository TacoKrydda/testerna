import MemoryBoard from "./components/MemoryBoard";
import { useMemoryReducer } from "./hooks/useMemoryReducer";
import "./App.css";
export default function App() {
  const game = useMemoryReducer();
  return (
    <div className="app">
      <MemoryBoard {...game} version="B" />
    </div>
  );
}
