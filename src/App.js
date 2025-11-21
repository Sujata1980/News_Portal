import { NewsProvider } from "./context/NewsContext";
import HomePage from "./pages/HomePage";

function App() {
  return (
    <NewsProvider>
      <HomePage />
    </NewsProvider>
  );
}

export default App;
