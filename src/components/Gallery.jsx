import { useState, useEffect, useCallback } from 'react';
import { HiX, HiChevronLeft, HiChevronRight } from 'react-icons/hi';

const images = [
  {
    src: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400&q=80&fm=webp',
    full: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1200&q=80&fm=webp',
    alt: 'Teacher teaching students in classroom',
    label: 'Interactive Learning',
  },
  {
    src: 'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=400&q=80&fm=webp',
    full: 'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=1200&q=80&fm=webp',
    alt: 'Students writing notes',
    label: 'Focused Studies',
  },
  {
    src: 'https://images.unsplash.com/photo-1588072432836-e10032774350?w=400&q=80&fm=webp',
    full: 'https://images.unsplash.com/photo-1588072432836-e10032774350?w=1200&q=80&fm=webp',
    alt: 'Teacher explaining on whiteboard',
    label: 'Concept Clarity',
  },
  {
    src: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=400&q=80&fm=webp',
    full: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&q=80&fm=webp',
    alt: 'Small group discussion',
    label: 'Group Discussions',
  },
  {
    src: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=400&q=80&fm=webp',
    full: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1200&q=80&fm=webp',
    alt: 'Computer learning session',
    label: 'Computer Lab',
  },
  {
    src: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=400&q=80&fm=webp',
    full: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=1200&q=80&fm=webp',
    alt: 'Prize and certificate distribution',
    label: 'Achievements',
  },
  {
    src: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400&q=80&fm=webp',
    full: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&q=80&fm=webp',
    alt: 'Modern classroom interior',
    label: 'Smart Classrooms',
  },
  {
    src: 'https://images.unsplash.com/photo-1520853504280-249b72dc947c?w=400&q=80&fm=webp',
    full: 'https://images.unsplash.com/photo-1520853504280-249b72dc947c?w=1200&q=80&fm=webp',
    alt: 'Happy students group photo',
    label: 'Happy Students',
  },
];

export default function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const open = useCallback((index) => setSelectedIndex(index), []);
  const close = useCallback(() => setSelectedIndex(null), []);
  const prev = useCallback(
    () => setSelectedIndex((i) => (i === 0 ? images.length - 1 : i - 1)),
    []
  );
  const next = useCallback(
    () => setSelectedIndex((i) => (i === images.length - 1 ? 0 : i + 1)),
    []
  );

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [selectedIndex, close, prev, next]);

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-sm font-semibold text-primary-600 uppercase tracking-wider mb-2">
            Gallery
          </h2>
          <h3 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            A Glimpse Into Our Classes
          </h3>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Click on any image to view full-screen. See the learning environment
            and moments that make Excel Tutors special.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((img, index) => (
            <button
              key={img.label}
              onClick={() => open(index)}
              className="group relative overflow-hidden rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 text-left"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full aspect-[4/3] object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white text-sm font-semibold">{img.label}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox overlay */}
      {selectedIndex !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center"
          onClick={close}
        >
          {/* Close button */}
          <button
            onClick={close}
            className="absolute top-4 right-4 text-white/80 hover:text-white z-10 p-2"
            aria-label="Close"
          >
            <HiX size={32} />
          </button>

          {/* Previous */}
          <button
            onClick={(e) => { e.stopPropagation(); prev(); }}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-2 z-10"
            aria-label="Previous"
          >
            <HiChevronLeft size={40} />
          </button>

          {/* Next */}
          <button
            onClick={(e) => { e.stopPropagation(); next(); }}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-2 z-10"
            aria-label="Next"
          >
            <HiChevronRight size={40} />
          </button>

          {/* Image */}
          <img
            src={images[selectedIndex].full}
            alt={images[selectedIndex].alt}
            onClick={(e) => e.stopPropagation()}
            className="max-w-[90vw] max-h-[85vh] object-contain rounded-lg shadow-2xl"
          />

          {/* Label */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black/50 text-white px-4 py-2 rounded-full text-sm font-medium">
            {images[selectedIndex].label} &mdash; {selectedIndex + 1} / {images.length}
          </div>
        </div>
      )}
    </section>
  );
}
