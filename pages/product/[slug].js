import axios from 'axios';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useContext, useMemo, useState } from 'react';
import { ChevronLeftIcon, ShieldCheckIcon, TruckIcon } from '@heroicons/react/24/outline';
import { toast } from 'react-toastify';
import ImageThumbs from '../../components/ImageThumbs';
import Layout from '../../components/Layout';
import QuantityBox from '../../components/QuantityBox';
import Product from '../../models/Product';
import db from '../../utils/db';
import { Store } from '../../utils/Store';

export default function ProductScreen({ product }) {
  const { state, dispatch } = useContext(Store);
  const router = useRouter();
  const [quantity, setQuantity] = useState(0);
  const [previewImageUrl, setPreviewImageUrl] = useState(product?.image || '');

  const galleryImages = useMemo(
    () => product ? [...new Set([product.image, ...(product.previewImages || [])].filter(Boolean))] : [],
    [product]
  );

  if (!product) {
    return (
      <Layout title="Product not found">
        <div className="py-20 text-center">
          <h1 className="section-title">We couldn’t find that product</h1>
          <Link href="/" className="primary-button mt-6">Return to the shop</Link>
        </div>
      </Layout>
    );
  }

  const existItem = state.cart.cartItems.find((item) => item.slug === product.slug);
  const existingQty = existItem ? existItem.quantity : 0;

  const addToCartHandler = async () => {
    let cartQuantity = quantity || existingQty || 1;
    const { data } = await axios.get(`/api/products/${product._id}`);
    if (data.countInStock < cartQuantity) {
      return toast.error('Sorry, this product is out of stock.');
    }
    dispatch({ type: 'CART_ADD_ITEM', payload: { ...product, quantity: cartQuantity } });
    router.push('/cart');
  };

  return (
    <Layout title={product.name}>
      <Link href="/" className="mb-6 inline-flex items-center gap-1 text-sm font-semibold text-slate-600 hover:text-amber-700">
        <ChevronLeftIcon className="h-4 w-4" /> Back to products
      </Link>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(340px,0.65fr)] lg:gap-12">
        <section className="grid gap-4 md:grid-cols-[84px_minmax(0,1fr)]">
          <div className="order-2 md:order-1">
            <ImageThumbs imageArray={galleryImages} selectedImage={previewImageUrl} onSelect={setPreviewImageUrl} />
          </div>
          <div className="relative order-1 aspect-square overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm md:order-2">
            <Image src={previewImageUrl} fill sizes="(max-width: 1024px) 100vw, 55vw" alt={product.name} priority className="object-contain p-4 sm:p-8" />
          </div>
        </section>

        <section className="lg:py-4">
          <p className="eyebrow">{product.brand}</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">{product.name}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-slate-500">
            <span className="rounded-full bg-stone-100 px-3 py-1">{product.category}</span>
            <span>★ {product.rating} · {product.numReviews} reviews</span>
          </div>
          <p className="mt-7 text-3xl font-bold text-slate-950">₹ {product.price}</p>
          <p className="mt-5 leading-7 text-slate-600">{product.description}</p>

          <div className="mt-8 rounded-3xl border border-stone-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-semibold">Availability</span>
              <span className={`rounded-full px-3 py-1 text-xs font-bold ${product.countInStock > 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                {product.countInStock > 0 ? 'In stock' : 'Out of stock'}
              </span>
            </div>
            <QuantityBox minValue={1} maxValue={product.countInStock} initValue={existingQty} setQuantity={setQuantity} />
            <button className="primary-button mt-2 w-full py-3.5" onClick={addToCartHandler} disabled={product.countInStock < 1}>Add to cart</button>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <div className="flex items-center gap-3 rounded-2xl bg-stone-100 p-4">
              <TruckIcon className="h-6 w-6 text-amber-700" />
              <div><p className="text-sm font-bold">Reliable delivery</p><p className="text-xs text-slate-500">Packed with care</p></div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl bg-stone-100 p-4">
              <ShieldCheckIcon className="h-6 w-6 text-amber-700" />
              <div><p className="text-sm font-bold">Secure checkout</p><p className="text-xs text-slate-500">Protected payments</p></div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}

export async function getServerSideProps(context) {
  await db.connect();
  const product = await Product.findOne({ slug: context.params.slug }).lean();
  await db.disconnect();
  return { props: { product: product ? db.convertDocToObj(product) : null } };
}
