import { useState, useEffect } from 'react';
import { fetchArtistInfo, fetchAlbums } from '../services/musicbrainzApi';

export function useBTSData() {
  const [artist, setArtist] = useState(null);
  const [albums, setAlbums] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        const [artistData, albumData] = await Promise.all([
          fetchArtistInfo(),
          fetchAlbums(),
        ]);
        setArtist(artistData);
        setAlbums(albumData);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return { artist, albums, loading, error };
}
