import Image from 'next/image';
import Link from 'next/link';
import { ShoppingBagIcon } from '@heroicons/react/24/outline';

export default function ProductItems({ product, addToCartHandler }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <Link href={`/product/${product.slug}`} className="relative block aspect-square overflow-hidden bg-stone-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 20vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        {product.onSale && (
          <span className="absolute left-3 top-3 rounded-full bg-red-500 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white shadow-sm">Sale</span>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-amber-700">{product.brand}</p>
        <Link href={`/product/${product.slug}`} className="mt-1 line-clamp-2 min-h-10 text-sm font-semibold leading-5 text-slate-900 hover:text-amber-700">
          {product.name}
        </Link>
        <div className="mt-auto flex items-center justify-between gap-2 pt-4">
          <p className="font-bold text-slate-950">₹ {product.price}</p>
          <button
            type="button"
            onClick={() => addToCartHandler(product)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-amber-400 text-slate-950 transition hover:bg-amber-500 active:scale-95"
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingBagIcon className="h-5 w-5" />
          </button>
        </div>
      </div>
    </article>
  );
}
