import ProductItems from './ProductItems';

export default function HBox({ title, itemList, addToCartHandler }) {
  if (!itemList?.length) return null;

  return (
    <section className="py-8">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <p className="eyebrow mb-2">Fresh picks</p>
          <h2 className="section-title">{title}</h2>
        </div>
        <span className="hidden text-sm text-slate-500 sm:block">Swipe to explore →</span>
      </div>
      <div className="hide-scroll-bar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-5 sm:mx-0 sm:px-0">
        {itemList.map((product) => (
          <div className="w-[68vw] max-w-[240px] shrink-0 snap-start sm:w-56" key={product._id || product.slug}>
            <ProductItems product={product} addToCartHandler={addToCartHandler} />
          </div>
        ))}
      </div>
    </section>
  );
}
