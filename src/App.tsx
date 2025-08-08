import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import BattleMap from './pages/BattleMap';
import Gallery from './pages/Gallery';
import GraffitiTranslator from './pages/GraffitiTranslator';
import NotFound from './pages/NotFound';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="battle-map" element={<BattleMap />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="translator" element={<GraffitiTranslator />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;