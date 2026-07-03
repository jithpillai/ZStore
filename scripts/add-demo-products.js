const { loadEnvConfig } = require('@next/env');
const mongoose = require('mongoose');

loadEnvConfig(process.cwd());

const demoProducts = [
  {
    name: 'Sunshine Romper Gift Set',
    slug: 'demo-sunshine-romper-set',
    category: 'Infants',
    image: '/images/romber1.jpg',
    previewImages: [
      '/images/romber2.jpg',
      '/images/romber3.jpg',
      '/images/santa_romber.jpg',
    ],
    price: 799,
    brand: 'Little Sprout',
    rating: 4.8,
    numReviews: 24,
    countInStock: 18,
    description: 'A soft everyday romper collection designed for easy changes, comfortable naps, and playful mornings.',
    isFeatured: true,
    isLatest: true,
    onSale: false,
    banner: '/images/banner1.jpg',
    sizesAvailable: ['0-3M', '3-6M', '6-12M'],
  },
  {
    name: 'Cozy Explorer Hoodie Set',
    slug: 'demo-cozy-explorer-hoodie',
    category: 'Boys',
    image: '/images/hoodieset.jpg',
    previewImages: [
      '/images/romber4.jpg',
      '/images/romber3.jpg',
      '/images/testing.jpg',
    ],
    price: 949,
    brand: 'Tiny Trails',
    rating: 4.6,
    numReviews: 17,
    countInStock: 12,
    description: 'A warm two-piece outfit with a relaxed fit for cool evenings, park visits, and weekend adventures.',
    isFeatured: true,
    isLatest: true,
    onSale: true,
    banner: '/images/banner2.jpg',
    sizesAvailable: ['1-2Y', '2-3Y', '3-4Y'],
  },
  {
    name: 'Twinkle Party Romper',
    slug: 'demo-twinkle-party-romper',
    category: 'Girls',
    image: '/images/santa_romber.jpg',
    previewImages: [
      '/images/romber2.jpg',
      '/images/romber1.jpg',
      '/images/romber4.jpg',
    ],
    price: 699,
    brand: 'Peach & Petal',
    rating: 4.7,
    numReviews: 31,
    countInStock: 21,
    description: 'A cheerful occasion-ready romper that stays soft and comfortable through every celebration.',
    isFeatured: false,
    isLatest: true,
    onSale: true,
    banner: '/images/banner3.jpg',
    sizesAvailable: ['3-6M', '6-12M', '12-18M'],
  },
  {
    name: 'Cuddle Cloud Teddy',
    slug: 'demo-cuddle-cloud-teddy',
    category: 'Toys',
    image: '/images/teddy.jpg',
    previewImages: [
      '/images/testing.jpg',
      '/images/hoodieset.jpg',
      '/images/teddy.jpg',
    ],
    price: 499,
    brand: 'Happy Hugs',
    rating: 4.9,
    numReviews: 46,
    countInStock: 30,
    description: 'A cuddly companion for story time, travel, and bedtime, made for little hands to hold close.',
    isFeatured: true,
    isLatest: false,
    onSale: false,
    banner: '/images/banner4.jpg',
    sizesAvailable: ['Medium'],
  },
  {
    name: 'First Steps Everyday Shoes',
    slug: 'demo-first-steps-shoes',
    category: 'Footwears',
    image: 'https://res.cloudinary.com/zeroto5/image/upload/v1675939970/nskpms5jklvowb4imfxc.webp',
    previewImages: [
      '/images/romber1.jpg',
      '/images/romber4.jpg',
      '/images/hoodieset.jpg',
    ],
    price: 849,
    brand: 'Little Walker',
    rating: 4.5,
    numReviews: 19,
    countInStock: 15,
    description: 'Lightweight everyday shoes with a flexible sole and an easy fit for confident first adventures.',
    isFeatured: true,
    isLatest: true,
    onSale: false,
    banner: '/images/banner5.jpg',
    sizesAvailable: ['EU 20', 'EU 21', 'EU 22'],
  },
  {
    name: 'Mini Adventure Travel Kit',
    slug: 'demo-mini-adventure-kit',
    category: 'Accessories',
    image: '/images/testing.jpg',
    previewImages: [
      '/images/teddy.jpg',
      '/images/hoodieset.jpg',
      '/images/romber3.jpg',
    ],
    price: 399,
    brand: 'Tiny Trails',
    rating: 4.3,
    numReviews: 12,
    countInStock: 25,
    description: 'A handy little essentials kit for quick outings, family visits, and organised travel days.',
    isFeatured: false,
    isLatest: true,
    onSale: true,
    banner: '/images/banner1.jpg',
    sizesAvailable: ['One size'],
  },
  {
    name: 'Comfy Cloud Lounge Set',
    slug: 'demo-comfy-cloud-lounge-set',
    category: 'Innerwears',
    image: '/images/romber4.jpg',
    previewImages: [
      '/images/romber1.jpg',
      '/images/romber2.jpg',
      '/images/romber3.jpg',
    ],
    price: 549,
    brand: 'Snuggle Soft',
    rating: 4.6,
    numReviews: 28,
    countInStock: 20,
    description: 'Breathable everyday layers with soft seams and a flexible fit for all-day comfort.',
    isFeatured: false,
    isLatest: true,
    onSale: false,
    banner: '/images/banner2.jpg',
    sizesAvailable: ['1-2Y', '2-3Y', '3-4Y'],
  },
  {
    name: 'Celebration Bow & Band Set',
    slug: 'demo-celebration-bow-set',
    category: 'Fancy',
    image: '/images/romber2.jpg',
    previewImages: [
      '/images/santa_romber.jpg',
      '/images/romber1.jpg',
      '/images/testing.jpg',
    ],
    price: 299,
    brand: 'Peach & Petal',
    rating: 4.4,
    numReviews: 14,
    countInStock: 32,
    description: 'A playful finishing-touch set for birthdays, family photos, and dress-up afternoons.',
    isFeatured: false,
    isLatest: true,
    onSale: true,
    banner: '/images/banner3.jpg',
    sizesAvailable: ['One size'],
  },
];

async function addDemoProducts() {
  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI is not configured');
  }

  await mongoose.connect(process.env.MONGODB_URI);
  const products = mongoose.connection.db.collection('products');
  const now = new Date();

  const result = await products.bulkWrite(
    demoProducts.map((product) => ({
      updateOne: {
        filter: { slug: product.slug },
        update: {
          $setOnInsert: {
            ...product,
            createdAt: now,
            updatedAt: now,
          },
        },
        upsert: true,
      },
    }))
  );

  const demoProductCount = await products.countDocuments({
    slug: { $in: demoProducts.map((product) => product.slug) },
  });

  console.log(`Added ${result.upsertedCount} demo products; ${demoProductCount} demo products are now available.`);
  await mongoose.disconnect();
}

addDemoProducts().catch(async (error) => {
  console.error(error.message);
  await mongoose.disconnect().catch(() => {});
  process.exitCode = 1;
});
