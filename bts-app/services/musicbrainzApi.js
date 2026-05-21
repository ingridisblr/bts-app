const BASE_URL = 'https://musicbrainz.org/ws/2';
const HEADERS = {
  'User-Agent': 'BTSDiscografiaApp/1.0 (projeto-academico)',
  Accept: 'application/json',
};

export const BTS_MBID = '4c900bca-ce60-4f95-8b6e-a3f6d2db1234';

export async function fetchArtistInfo() {
  const url = `${BASE_URL}/artist/${BTS_MBID}?inc=url-rels+tags&fmt=json`;
  const res = await fetch(url, { headers: HEADERS });
  if (!res.ok) throw new Error(`Erro ${res.status} ao buscar artista`);
  return res.json();
}


export async function fetchAlbums() {
  const url = `${BASE_URL}/release-group?artist=${BTS_MBID}&type=album|ep|single&limit=100&fmt=json`;
  const res = await fetch(url, { headers: HEADERS });
  if (!res.ok) throw new Error(`Erro ${res.status} ao buscar álbuns`);
  const data = await res.json();

  const sorted = (data['release-groups'] || []).sort((a, b) => {
    const da = a['first-release-date'] || '';
    const db = b['first-release-date'] || '';
    return da.localeCompare(db);
  });

  return sorted;
}

export async function fetchAlbumTracks(releaseGroupMbid) {
  const relUrl = `${BASE_URL}/release?release-group=${releaseGroupMbid}&limit=1&fmt=json`;
  const relRes = await fetch(relUrl, { headers: HEADERS });
  if (!relRes.ok) throw new Error(`Erro ${relRes.status}`);
  const relData = await relRes.json();

  const releases = relData.releases || [];
  if (releases.length === 0) return [];

  const releaseId = releases[0].id;

  const tracksUrl = `${BASE_URL}/release/${releaseId}?inc=recordings&fmt=json`;
  const tracksRes = await fetch(tracksUrl, { headers: HEADERS });
  if (!tracksRes.ok) throw new Error(`Erro ${tracksRes.status}`);
  const tracksData = await tracksRes.json();

  const media = tracksData.media || [];
  const tracks = [];
  media.forEach((disc) => {
    (disc.tracks || []).forEach((t) => {
      tracks.push({
        id: t.id,
        number: t.number,
        title: t.title,
        length: t.length,
        position: t.position,
      });
    });
  });

  return tracks;
}

export function formatDuration(ms) {
  if (!ms) return '—';
  const totalSec = Math.floor(ms / 1000);
  const min = Math.floor(totalSec / 60);
  const sec = totalSec % 60;
  return `${min}:${String(sec).padStart(2, '0')}`;
}

export function typeColor(type) {
  switch (type?.toLowerCase()) {
    case 'album': return '#7b2fbe';
    case 'ep': return '#be2f7b';
    case 'single': return '#2f7bbe';
    default: return '#555';
  }
}
