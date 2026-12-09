import { Toaster } from "@/components/ui/sonner";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";

// This portfolio is a single-page experience. Rendering Home directly avoids
// client-side route matching issues on GitHub Pages project-site URLs.
function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <Toaster />
        <Home />
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
