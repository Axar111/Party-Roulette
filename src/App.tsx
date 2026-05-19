import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './components/ThemeContext';
import { AppLayout } from './layouts/AppLayout';
import { Home } from './components/Home';
import { Game } from './components/Game';
import { TruthOrDare } from './components/TruthOrDare';
import { NeverHaveIEver } from './components/NeverHaveIEver';
import { CouplesMode } from './components/CouplesMode';
import { MostLikelyTo } from './components/MostLikelyTo';
import { DrinkRoulette } from './components/DrinkRoulette';
import { WouldYouRather } from './components/WouldYouRather';
import { Paranoia } from './components/Paranoia';
import { HotSeat } from './components/HotSeat';
import { Settings } from './components/Settings';
import { Favorites } from './components/Favorites';
import { History } from './components/History';

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <AppLayout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/game/:category" element={<Game />} />
            <Route path="/truth-or-dare" element={<TruthOrDare />} />
            <Route path="/never-have-i-ever" element={<NeverHaveIEver />} />
            <Route path="/couples" element={<CouplesMode />} />
            <Route path="/most-likely-to" element={<MostLikelyTo />} />
            <Route path="/drink-roulette" element={<DrinkRoulette />} />
            <Route path="/would-you-rather" element={<WouldYouRather />} />
            <Route path="/paranoia" element={<Paranoia />} />
            <Route path="/hot-seat" element={<HotSeat />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/history" element={<History />} />
            <Route path="/settings" element={<Settings />} />
            {/* Catch-all to home */}
            <Route path="*" element={<Home />} />
          </Routes>
        </AppLayout>
      </Router>
    </ThemeProvider>
  );
}
