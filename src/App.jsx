import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import MatchesSection from "./components/MatchesSection/MatchesSection";
import NewsSection from "./components/NewsSection/NewsSection";

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <MatchesSection />
        <NewsSection />
      </main>
    </>
  );
}

export default App;