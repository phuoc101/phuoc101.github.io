import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Iceberg from './pages/Iceberg';
import NotFound from './pages/NotFound';

const SECTION_ROUTES = [
  'publications',
  'projects',
  'cv',
  'other',
  'other/reading',
  'other/anime',
  'other/sports',
  'reading',
  'anime',
  'sports',
  'contact',
];

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Iceberg />} />
        {SECTION_ROUTES.map((path) => (
          <Route key={path} path={path} element={<Iceberg />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
