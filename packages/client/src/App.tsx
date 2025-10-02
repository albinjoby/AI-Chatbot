import { useEffect } from 'react';
import { Chat } from './components/Chat';

function App() {
   useEffect(() => {
      // Initialize theme on app load
      const stored = localStorage.getItem('theme');
      const systemPrefersDark = window.matchMedia(
         '(prefers-color-scheme: dark)'
      ).matches;
      const theme = stored || (systemPrefersDark ? 'dark' : 'light');

      document.documentElement.classList.remove('light', 'dark');
      document.documentElement.classList.add(theme);
   }, []);

   return (
      <div className="min-h-screen bg-background p-4 flex items-center justify-center transition-colors duration-200">
         <Chat />
      </div>
   );
}

export default App;
