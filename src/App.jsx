import Footer from './components/Footer';
import Gallery from './components/Gallery';
import Hero from './components/Hero';

const App = () => {
  return (
    <div className="w-full h-screen bg-linear-to-t from-[#05640a] via-[#beb20f] to-[#9f077e]">
      <div className="h-full overflow-y-auto sm:overflow-hidden scrollbar-none">
        <Hero />
        <Gallery />
        <Footer />
      </div>
    </div>
  );
};

export default App;
