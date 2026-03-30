import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from './assets/vite.svg';
import heroImg from './assets/hero.png';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center">
      <section id="center" className="text-center">
        <div className="hero mb-8">
          <img src={heroImg} className="rounded-lg shadow-lg" width="170" height="179" alt="Hero" />
          <div className="flex justify-center space-x-4 mt-4">
            <img src={reactLogo} className="w-16 h-16" alt="React logo" />
            <img src={viteLogo} className="w-16 h-16" alt="Vite logo" />
          </div>
        </div>
        <div>
          <h1 className="text-4xl font-bold text-blue-600">Get started</h1>
          <p className="text-gray-700 mt-2">
            Edit <code className="bg-gray-200 px-1 py-0.5 rounded">src/App.jsx</code> and save to test <code className="bg-gray-200 px-1 py-0.5 rounded">HMR</code>
          </p>
        </div>
        <button
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps" className="mt-12">
        <div id="docs" className="text-center">
          <svg className="icon w-12 h-12 text-blue-500 mx-auto" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2 className="text-2xl font-semibold mt-4">Documentation</h2>
          <p className="text-gray-600">Your questions, answered</p>
          <ul className="mt-4">
            <li>
              <a href="https://vite.dev/" target="_blank" className="flex items-center justify-center space-x-2">
                <img className="logo w-8 h-8" src={viteLogo} alt="" />
                <span className="text-blue-500 hover:underline">Explore Vite</span>
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank" className="flex items-center justify-center space-x-2">
                <img className="button-icon w-8 h-8" src={reactLogo} alt="" />
                <span className="text-blue-500 hover:underline">Learn more</span>
              </a>
            </li>
          </ul>
        </div>
        <div id="social" className="text-center mt-8">
          <svg className="icon w-12 h-12 text-blue-500 mx-auto" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2 className="text-2xl font-semibold mt-4">Connect with us</h2>
          <p className="text-gray-600">Join the Vite community</p>
          <ul className="mt-4 flex justify-center space-x-4">
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank" className="flex items-center space-x-2">
                <svg
                  className="button-icon w-6 h-6 text-blue-500"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                <span className="text-blue-500 hover:underline">GitHub</span>
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank" className="flex items-center space-x-2">
                <svg
                  className="button-icon w-6 h-6 text-blue-500"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                <span className="text-blue-500 hover:underline">Discord</span>
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank" className="flex items-center space-x-2">
                <svg
                  className="button-icon w-6 h-6 text-blue-500"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                <span className="text-blue-500 hover:underline">X.com</span>
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank" className="flex items-center space-x-2">
                <svg
                  className="button-icon w-6 h-6 text-blue-500"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                <span className="text-blue-500 hover:underline">Bluesky</span>
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </div>
  );
}

export default App;
