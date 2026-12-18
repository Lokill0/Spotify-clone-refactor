import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Search from './pages/Search';
import AlbumPage from './pages/AlbumPage';
import ArtistPage from './pages/ArtistPage';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<Search />} />
        <Route path="/album/:id" element={<AlbumPage />} />
        <Route path="/artist/:name" element={<ArtistPage />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}