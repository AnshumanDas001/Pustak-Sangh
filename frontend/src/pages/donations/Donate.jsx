import { useState } from 'react';
import axios from 'axios';
import getBaseUrl from '../../utils/baseURL';

const Donate = () => {
  const [form, setForm] = useState({
    title: '',
    description: '',
    categories: '', // comma separated
    coverImage: '',
    file: null,
    donorName: '',
    donorContact: '',
    address: '',
    lat: '',
    lng: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setMessage('Uploading image...');
    try {
      const fd = new FormData();
      fd.append('image', file);
      const { data } = await axios.post(`${getBaseUrl()}/api/donations/upload`, fd, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      // store absolute URL for display/use
      const absolute = `${getBaseUrl()}${data.path}`;
      setForm((f) => ({ ...f, coverImage: absolute }));
      setMessage('Image uploaded');
    } catch (err) {
      setMessage(err?.response?.data?.message || 'Failed to upload image');
    }
  }

  const useMyLocation = () => {
    if (!navigator.geolocation) {
      setMessage('Geolocation is not supported in this browser');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setForm((f) => ({ ...f, lat: latitude.toString(), lng: longitude.toString() }));
        setMessage('Location captured');
      },
      (err) => setMessage(err.message || 'Failed to get location'),
      { enableHighAccuracy: true }
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage('');
    try {
      const payload = {
        title: form.title,
        description: form.description,
        categories: form.categories
          ? form.categories.split(',').map((s) => s.trim()).filter(Boolean)
          : [],
        coverImage: form.coverImage || undefined,
        donorName: form.donorName,
        donorContact: form.donorContact || undefined,
        address: form.address || undefined,
        lat: Number(form.lat),
        lng: Number(form.lng),
      };
      const { data } = await axios.post(`${getBaseUrl()}/api/donations`, payload);
      setMessage('Donation listed successfully');
      // reset some fields
      setForm((f) => ({ ...f, title: '', description: '', categories: '', coverImage: '', address: '' }));
    } catch (err) {
      setMessage(err?.response?.data?.message || 'Failed to submit');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-screen-md mx-auto px-4 py-8">
      <h1 className="text-2xl font-semibold mb-6">Donate a Book</h1>

      {message && (
        <div className="mb-4 text-sm text-blue-700 bg-blue-50 p-2 rounded">{message}</div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm mb-1">Title*</label>
          <input name="title" value={form.title} onChange={handleChange} required className="w-full border rounded px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm mb-1">Description</label>
          <textarea name="description" value={form.description} onChange={handleChange} className="w-full border rounded px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm mb-1">Categories (comma separated)</label>
          <input name="categories" value={form.categories} onChange={handleChange} className="w-full border rounded px-3 py-2" />
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm mb-1">Cover Image (from computer)</label>
            <input type="file" accept="image/*" onChange={handleFile} className="w-full border rounded px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm mb-1">Or paste Image URL</label>
            <input name="coverImage" value={form.coverImage} onChange={handleChange} className="w-full border rounded px-3 py-2" />
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm mb-1">Your Name*</label>
            <input name="donorName" value={form.donorName} onChange={handleChange} required className="w-full border rounded px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm mb-1">Contact (phone/email)</label>
            <input name="donorContact" value={form.donorContact} onChange={handleChange} className="w-full border rounded px-3 py-2" />
          </div>
        </div>
        <div>
          <label className="block text-sm mb-1">Address</label>
          <input name="address" value={form.address} onChange={handleChange} className="w-full border rounded px-3 py-2" />
        </div>
        <div className="grid sm:grid-cols-3 gap-4 items-end">
          <div>
            <label className="block text-sm mb-1">Latitude*</label>
            <input name="lat" value={form.lat} onChange={handleChange} required className="w-full border rounded px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm mb-1">Longitude*</label>
            <input name="lng" value={form.lng} onChange={handleChange} required className="w-full border rounded px-3 py-2" />
          </div>
          <div>
            <button type="button" onClick={useMyLocation} className="bg-gray-900 text-white px-4 py-2 rounded w-full">Use my location</button>
          </div>
        </div>

        <button disabled={submitting} className="bg-primary px-6 py-2 text-white rounded disabled:opacity-60">
          {submitting ? 'Submitting...' : 'List Donation'}
        </button>
      </form>
    </div>
  );
};

export default Donate;
