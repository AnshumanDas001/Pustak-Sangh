import { useEffect, useState } from 'react';
import axios from 'axios';
import getBaseUrl from '../../utils/baseURL';
import { Link } from 'react-router-dom';
import DonationCard from '../../components/DonationCard';
import PageFade from '../../components/PageFade';

const Nearby = () => {
  const [coords, setCoords] = useState({ lat: '', lng: '' });
  const [distanceKm, setDistanceKm] = useState(10);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [items, setItems] = useState([]);

  const captureLocation = () => {
    setError('');
    if (!navigator.geolocation) {
      setError('Geolocation is not supported');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
      },
      (err) => setError(err.message || 'Failed to get location'),
      { enableHighAccuracy: true }
    );
  };

  const fetchNearby = async () => {
    if (coords.lat === '' || coords.lng === '') {
      setError('Please capture your location');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const { data } = await axios.get(
        `${getBaseUrl()}/api/donations/nearby`,
        {
          params: { lat: coords.lat, lng: coords.lng, maxDistanceKm: distanceKm },
        }
      );
      setItems(data);
    } catch (e) {
      setError(e?.response?.data?.message || 'Failed to load nearby donations');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // try to auto-capture once
    captureLocation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <PageFade>
    <div className="max-w-screen-xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">Nearby Donations</h1>
        <Link to="/donate" className="text-sm underline">Donate a book</Link>
      </div>

      <div className="flex flex-wrap items-end gap-4 mb-4">
        <div>
          <label className="block text-sm mb-1">Distance: {distanceKm} km</label>
          <input
            type="range"
            min="1"
            max="50"
            value={distanceKm}
            onChange={(e) => setDistanceKm(Number(e.target.value))}
          />
        </div>
        <div>
          <label className="block text-sm mb-1">Latitude</label>
          <input
            className="border rounded px-3 py-2"
            value={coords.lat}
            onChange={(e) => setCoords((c) => ({ ...c, lat: e.target.value }))}
          />
        </div>
        <div>
          <label className="block text-sm mb-1">Longitude</label>
          <input
            className="border rounded px-3 py-2"
            value={coords.lng}
            onChange={(e) => setCoords((c) => ({ ...c, lng: e.target.value }))}
          />
        </div>
        <button onClick={captureLocation} className="bg-gray-900 text-white px-4 py-2 rounded">Use my location</button>
        <button onClick={fetchNearby} disabled={loading} className="bg-primary text-white px-4 py-2 rounded disabled:opacity-60">
          {loading ? 'Loading...' : 'Search'}
        </button>
      </div>

      {error && <div className="mb-4 text-sm text-red-700 bg-red-50 p-2 rounded">{error}</div>}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {items.map((item) => (
          <DonationCard key={item._id} item={item} />
        ))}
      </div>

      {items.length === 0 && !loading && !error && (
        <div className="text-sm text-gray-600">
          No donations found in this range. Try increasing distance,
          or click "Use suggested location" above and Search again.
        </div>
      )}
    </div>
    </PageFade>
  );
};

export default Nearby;
