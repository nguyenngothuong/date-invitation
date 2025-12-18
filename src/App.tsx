import { useRef } from 'react';
import { Hero } from './components/Hero';
import { Timeline } from './components/Timeline';
import { RSVP } from './components/RSVP';

function App() {
  const customRef = useRef<HTMLDivElement>(null);

  const scrollToContent = () => {
    customRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="font-serif antialiased bg-[#fdfcf0] min-h-screen selection:bg-romantic-red/20 text-gray-800">
      <Hero onOpen={scrollToContent} />

      <div ref={customRef} className="bg-gradient-to-b from-[#fdfcf0] to-white px-4 md:px-0">
        <Timeline />
        <RSVP />
      </div>

      <footer className="text-center py-16 text-gray-400 text-sm font-serif tracking-widest uppercase bg-white">
        — Gửi người anh thương —
      </footer>
    </div>
  );
}

export default App;
