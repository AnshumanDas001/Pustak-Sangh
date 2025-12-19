import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import getBaseUrl from '../../utils/baseURL';
import PageFade from '../../components/PageFade';

const InfoRow = ({ label, children }) => (
  <div className="flex gap-2 text-sm">
    <span className="text-gray-500 min-w-28">{label}</span>
    <div className="text-gray-800">{children}</div>
  </div>
);

const DonationDetails = () => {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;
    async function run() {
      setLoading(true);
      setError('');
      try {
        const { data } = await axios.get(`${getBaseUrl()}/api/donations/${id}`);
        if (mounted) setItem(data);
      } catch (e) {
        if (mounted) setError(e?.response?.data?.message || 'Failed to load');
      } finally {
        if (mounted) setLoading(false);
      }
    }
    run();
    return () => { mounted = false };
  }, [id]);

  if (loading) return <div className="max-w-screen-xl mx-auto px-4 py-10 text-sm text-gray-600">Loading...</div>;
  if (error) return <div className="max-w-screen-xl mx-auto px-4 py-10 text-sm text-red-600">{error}</div>;
  if (!item) return null;

  return (
    <PageFade>
      <div className="max-w-screen-xl mx-auto px-4 py-8 grid md:grid-cols-[360px_1fr] gap-8">
        <div className="rounded-lg overflow-hidden border bg-white shadow-sm max-w-sm">
          {item.coverImage ? (
            <img src={item.coverImage} alt={item.title} className="w-full object-cover" style={{ aspectRatio: '2 / 3' }} />
          ) : (
            <div className="w-full aspect-[2/3] flex items-center justify-center text-gray-400">No cover</div>
          )}
        </div>

        <div className="space-y-4">
          <h1 className="text-3xl font-semibold">{item.title}</h1>
          {item.description && <p className="text-lg text-gray-700 leading-relaxed">{item.description}</p>}

          <div className="space-y-3">
            <InfoRow label="Categories"><span className="text-base">{item.categories?.join(', ') || '—'}</span></InfoRow>
            <InfoRow label="Address"><span className="text-base">{item.address || '—'}</span></InfoRow>
            <InfoRow label="Donor"><span className="text-base">{item.donorName || '—'}</span></InfoRow>
            <InfoRow label="Contact"><span className="text-base">{item.donorContact || '—'}</span></InfoRow>
            <InfoRow label="Status"><span className="text-base">{item.available ? 'Available' : 'Not available'}</span></InfoRow>
          </div>

          <div className="flex gap-3 pt-2">
            <Link to="/nearby" className="px-4 py-2 rounded bg-gray-100 hover:bg-gray-200">Back to nearby</Link>
            <Link to="/" className="px-4 py-2 rounded bg-indigo-600 text-white">Home</Link>
          </div>
        </div>
      </div>
    </PageFade>
  );
};

export default DonationDetails;
