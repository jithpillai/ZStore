import Image from 'next/image';

export default function ImageThumbs({ imageArray = [], onSelect = () => {}, selectedImage }) {
  if (!imageArray.length) return null;

  return (
    <div className="hide-scroll-bar flex gap-3 overflow-x-auto pb-2 md:max-h-[560px] md:flex-col md:overflow-y-auto md:overflow-x-hidden md:pr-2">
      {imageArray.map((imageUrl, index) => (
        <button
          type="button"
          key={`${imageUrl}-${index}`}
          onClick={() => onSelect(imageUrl)}
          className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 bg-white transition ${
            selectedImage === imageUrl
              ? 'border-amber-500 shadow-md ring-2 ring-amber-100'
              : 'border-stone-200 hover:border-amber-300'
          }`}
          aria-label={`View product image ${index + 1}`}
          aria-pressed={selectedImage === imageUrl}
        >
          <Image src={imageUrl} alt="" fill sizes="80px" className="object-cover" />
        </button>
      ))}
    </div>
  );
}
