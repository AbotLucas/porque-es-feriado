import "./App.css";
import Content from "./components/content";
import Footer from "./components/footer";
import Header from "./components/header";

function App() {
  return (
    <div className="flex flex-col min-h-screen w-screen justify-between">
      <Header />
      <Content />
      <Footer />
    </div>
  );
}

export default App;
