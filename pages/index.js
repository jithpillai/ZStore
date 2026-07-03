import axios from 'axios';
import { useContext } from 'react';
import Image from 'next/image';
import { toast } from 'react-toastify';
import Layout from '../components/Layout';
import ProductItems from '../components/ProductItems';
import Product from '../models/Product';
import db from '../utils/db';
import { Store } from '../utils/Store';
import { Carousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css';
import Link from 'next/link';
import HBox from '../components/HBox';
import CategoryButtons from '../components/CategoryButtons';

export default function Home({ latestProducts, featuredProducts , saleProducts}) {
  const { state, dispatch } = useContext(Store);
  const { cart } = state;

  const addToCartHandler = async (product) => {
    const existItem = cart.cartItems.find((x) => x.slug === product.slug);
    const quantity = existItem ? existItem.quantity + 1 : 1;
    const { data } = await axios.get(`/api/products/${product._id}`);
    if (data.countInStock < quantity) {
      return toast.error('Sorry product is out of stock.');
    }
    dispatch({
      type: 'CART_ADD_ITEM',
      payload: { ...product, quantity: quantity },
    });
    toast.success('Product added to the cart.');
  };

  return (
    <Layout title="Home">
      {featuredProducts.length > 0 && (
        <section className="overflow-hidden rounded-3xl bg-slate-950 shadow-xl">
          <Carousel showThumbs={false} showStatus={false} infiniteLoop autoPlay interval={5500} stopOnHover swipeable>
            {featuredProducts.map((product) => (
              <div key={product._id} className="relative min-h-[300px] md:min-h-[460px]">
                <Image src={product.banner || product.image} alt={product.name} fill priority className="object-cover opacity-75" sizes="100vw" />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/55 to-transparent" />
                <div className="absolute inset-0 flex items-center p-7 text-left sm:p-12 md:p-16">
                  <div className="max-w-xl text-white">
                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-amber-300">Made for little moments</p>
                    <h1 className="text-3xl font-bold leading-tight sm:text-5xl">Comfort they’ll love. Style you’ll adore.</h1>
                    <p className="mt-4 max-w-lg text-sm leading-6 text-stone-200 sm:text-base">Discover playful everyday essentials selected for growing kids and busy parents.</p>
                    <Link href={`/product/${product.slug}`} className="primary-button mt-7">Shop {product.name}</Link>
                  </div>
                </div>
              </div>
            ))}
          </Carousel>
        </section>
      )}

      <CategoryButtons />
      <HBox title="New arrivals" itemList={latestProducts} addToCartHandler={addToCartHandler} />

      {saleProducts.length > 0 && (
        <section className="py-8">
          <div className="mb-6">
            <p className="eyebrow mb-2">A little extra joy</p>
            <h2 className="section-title">Special offers</h2>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-5">
            {saleProducts.map((product) => (
              <ProductItems product={product} key={product.slug} addToCartHandler={addToCartHandler} />
            ))}
          </div>
        </section>
      )}

      <section className="my-10 grid gap-4 rounded-3xl bg-amber-100 p-6 sm:grid-cols-3 sm:p-8">
        {[
          ['Easy discoveries', 'Browse thoughtful picks for every stage.'],
          ['Secure checkout', 'Simple, familiar and protected payments.'],
          ['Here to help', 'Friendly support when you need it.'],
        ].map(([heading, text]) => (
          <div key={heading} className="rounded-2xl bg-white/70 p-5">
            <h3 className="font-bold text-slate-950">{heading}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
          </div>
        ))}
      </section>
    </Layout>
  );
}

export async function getServerSideProps() {
  await db.connect();
  const saleProducts = await Product.find({ onSale: true }).lean();
  const latestProducts = await Product.find({ isLatest: true }).lean();
  const featuredProducts = await Product.find({ isFeatured: true }).lean();
  return {
    props: {
      featuredProducts: featuredProducts.map(db.convertDocToObj),
      latestProducts: latestProducts.map(db.convertDocToObj),
      saleProducts: saleProducts.map(db.convertDocToObj)
    },
  };
}
