require('dotenv').config();
const mongoose = require('mongoose');
const Donation = require('./donations/donation.model');

async function main() {
  const MONGO = process.env.DB_URL;
  if (!MONGO) throw new Error('DB_URL missing');
  await mongoose.connect(MONGO);

  const samples = [
    {
      title: 'The Alchemist',
      description: 'Paperback, lightly used.',
      categories: ['Fiction'],
      coverImage: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?q=80&w=1200&auto=format&fit=crop',
      donorName: 'Aarav',
      donorContact: 'aarav@example.com',
      address: 'Indiranagar, Bengaluru',
      location: { type: 'Point', coordinates: [77.6408, 12.9719] },
    },
    {
      title: 'Clean Code',
      description: 'Great condition, a few highlights.',
      categories: ['Programming'],
      coverImage: 'https://images.unsplash.com/photo-1553729784-e91953dec042?q=80&w=1200&auto=format&fit=crop',
      donorName: 'Neha',
      donorContact: 'neha@example.com',
      address: 'Hitech City, Hyderabad',
      location: { type: 'Point', coordinates: [78.3826, 17.4483] },
    },
    {
      title: 'Atomic Habits',
      description: 'Like new.',
      categories: ['Self-help'],
      coverImage: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1200&auto=format&fit=crop',
      donorName: 'Rohan',
      donorContact: 'rohan@example.com',
      address: 'Andheri West, Mumbai',
      location: { type: 'Point', coordinates: [72.8260, 19.1414] },
    },
    {
      title: 'Introduction to Algorithms',
      description: 'Heavy textbook, some notes inside.',
      categories: ['Education'],
      coverImage: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=1200&auto=format&fit=crop',
      donorName: 'Simran',
      donorContact: 'simran@example.com',
      address: 'Kothrud, Pune',
      location: { type: 'Point', coordinates: [73.8077, 18.5074] },
    },
    {
      title: 'Sapiens',
      description: 'Hardcover, excellent condition.',
      categories: ['History'],
      coverImage: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?q=80&w=1200&auto=format&fit=crop',
      donorName: 'Ishaan',
      donorContact: 'ishaan@example.com',
      address: 'Connaught Place, New Delhi',
      location: { type: 'Point', coordinates: [77.2195, 28.6304] },
    },
    {
      title: 'The Pragmatic Programmer',
      description: 'Minor wear on cover.',
      categories: ['Programming'],
      coverImage: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?q=80&w=1200&auto=format&fit=crop',
      donorName: 'Meera',
      donorContact: 'meera@example.com',
      address: 'Gachibowli, Hyderabad',
      location: { type: 'Point', coordinates: [78.3489, 17.4435] },
    },
    {
      title: 'Thinking, Fast and Slow',
      description: 'Some pencil notes.',
      categories: ['Psychology'],
      coverImage: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1200&auto=format&fit=crop',
      donorName: 'Ananya',
      donorContact: 'ananya@example.com',
      address: 'Salt Lake, Kolkata',
      location: { type: 'Point', coordinates: [88.408, 22.586] },
    },
    {
      title: 'Deep Work',
      description: 'Like new.',
      categories: ['Productivity'],
      coverImage: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=1200&auto=format&fit=crop',
      donorName: 'Kabir',
      donorContact: 'kabir@example.com',
      address: 'Viman Nagar, Pune',
      location: { type: 'Point', coordinates: [73.915, 18.567] },
    },
    {
      title: 'Zero to One',
      description: 'Startup classic.',
      categories: ['Business'],
      coverImage: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?q=80&w=1200&auto=format&fit=crop',
      donorName: 'Arjun',
      donorContact: 'arjun@example.com',
      address: 'Koramangala, Bengaluru',
      location: { type: 'Point', coordinates: [77.6271, 12.9352] },
    },
    {
      title: 'The Subtle Art of Not Giving a F*ck',
      description: 'Orange cover, popular read.',
      categories: ['Self-help'],
      coverImage: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?q=80&w=1200&auto=format&fit=crop',
      donorName: 'Priya',
      donorContact: 'priya@example.com',
      address: 'Bandra West, Mumbai',
      location: { type: 'Point', coordinates: [72.8365, 19.0605] },
    },
    {
      title: 'Educated',
      description: 'Memoir, great condition.',
      categories: ['Biography'],
      coverImage: 'https://images.unsplash.com/photo-1544717305-996b815c338c?q=80&w=1200&auto=format&fit=crop',
      donorName: 'Ritika',
      donorContact: 'ritika@example.com',
      address: 'Bistupur, Jamshedpur',
      location: { type: 'Point', coordinates: [86.183, 22.793] },
    },
    // Local to user (within ~10km of 19.41335, 72.82795)
    {
      title: 'Local Physics Workbook',
      description: 'Practice problems, lightly used.',
      categories: ['Education'],
      coverImage: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0ea?q=80&w=1200&auto=format&fit=crop',
      donorName: 'Local Donor 1',
      donorContact: 'local1@example.com',
      address: 'Near Navghar, Vasai',
      location: { type: 'Point', coordinates: [72.8305, 19.4180] },
    },
    {
      title: 'Marathi Literature Collection',
      description: 'Collection of short stories.',
      categories: ['Fiction'],
      coverImage: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=1200&auto=format&fit=crop',
      donorName: 'Local Donor 2',
      donorContact: 'local2@example.com',
      address: 'Vasai West',
      location: { type: 'Point', coordinates: [72.8219, 19.4072] },
    }
  ];

  try {
    await Donation.deleteMany({});
    const res = await Donation.insertMany(samples);
    console.log(`Seeded ${res.length} donations`);
  } finally {
    await mongoose.disconnect();
  }
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
