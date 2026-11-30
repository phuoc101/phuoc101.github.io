import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Publications from './pages/Publications';
import Projects from './pages/Projects';
import CV from './pages/CV';
import Reading from './pages/Reading';
import Anime from './pages/Anime';
import Sports from './pages/Sports';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="publications" element={<Publications />} />
        <Route path="projects" element={<Projects />} />
        <Route path="cv" element={<CV />} />
        <Route path="other/reading" element={<Reading />} />
        <Route path="other/anime" element={<Anime />} />
        <Route path="other/sports" element={<Sports />} />
        <Route path="reading" element={<Navigate to="/other/reading" replace />} />
        <Route path="anime" element={<Navigate to="/other/anime" replace />} />
        <Route path="sports" element={<Navigate to="/other/sports" replace />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
