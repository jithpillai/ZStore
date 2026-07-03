import Link from 'next/link';
import data from '../utils/data';

export default function CategoryButtons() {
  return (
    <section className="py-8">
      <p className="eyebrow mb-3">Find their favourites</p>
      <div className="hide-scroll-bar -mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
        {data.categories.map((category) => (
          <Link
            href={`/search?query=&pageType=category&category=${encodeURIComponent(category)}`}
            key={category}
            className="shrink-0 rounded-full border border-amber-200 bg-amber-50 px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-amber-400 hover:bg-amber-400 hover:text-slate-950"
          >
            {category}
          </Link>
        ))}
      </div>
    </section>
  );
}
