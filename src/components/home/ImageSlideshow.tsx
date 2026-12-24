
import { useEffect, useRef, useState, useCallback } from "react";


const ImageSlideshow = () => {

  const images = [
    "/image-children-page/banner-d.jpg",
    "/image-children-page/banner-e.jpg",
    "/image-children-page/banner-f.svg",
    "/image-children-page/banner-i.jpg",
  ];

  const slides = [images[images.length - 1], ...images, images[0]];

  const sliderRef = useRef<HTMLDivElement>(null);

  const isAnimating = useRef(false);

  const [index, setIndex] = useState(1); 
  const [paused, setPaused] = useState(false);

  const AUTO_DURATION = 1000;      // smooth auto-slide (ms)
  const MANUAL_DURATION = 300;     // faster manual click (ms)
  const INTERVAL = 7000;           // auto-slide interval (ms)


  useEffect(() => {
    const el = sliderRef.current;
    if (el) el.style.transform = "translateX(-100%)";
  }, []);


  const moveTo = (i: number, fast = false) => {
    if (isAnimating.current) return;

    const el = sliderRef.current;
    if (!el) return;

    isAnimating.current = true;

    const duration = fast ? MANUAL_DURATION : AUTO_DURATION;

    el.style.transition = `transform ${duration}ms ease`;
    el.style.transform = `translateX(-${i * 100}%)`;

    setIndex(i);
  };


  const next = useCallback(
    (fast = false) => moveTo(index + 1, fast),
    [index]
  );


  const prev = useCallback(
    (fast = false) => moveTo(index - 1, fast),
    [index]
  );


  useEffect(() => {
    if (paused) return;

    const timer = setInterval(() => next(false), INTERVAL);
    return () => clearInterval(timer);
  }, [paused, next]);


  useEffect(() => {
    const el = sliderRef.current;
    if (!el) return;

    const onEnd = () => {
      el.style.transition = "none";

      if (index === slides.length - 1) {
        el.style.transform = "translateX(-100%)";
        setIndex(1);
      }
      else if (index === 0) {
        el.style.transform = `translateX(-${images.length * 100}%)`;
        setIndex(images.length);
      }

      isAnimating.current = false;
    };

    el.addEventListener("transitionend", onEnd);
    return () => el.removeEventListener("transitionend", onEnd);
  }, [index, images.length, slides.length]);


  return (
    <div className="relative w-full overflow-hidden
      h-[220px]
      sm:h-[340px]
      md:h-[380px]
      lg:h-[400px]
      xl:h-[420px]
      2xl:h-[440px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div ref={sliderRef} className="flex h-full will-change-transform">
        {slides.map((src, i) => (
          <img
            key={i}
            src={src}
            alt=""
            className="w-full h-full object-cover flex-shrink-0"
          />
        ))}
      </div>
      <button aria-label="Previous Slide"
        onClick={() => prev(true)}
        className="absolute top-1/2 left-3 -translate-y-1/2 bg-black/60 text-white w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full text-base md:text-xl flex items-center justify-center transition-all duration-300 select-none hover:text-red-600"
      >
        &lt;
      </button>
      <button aria-label="Next Slide"
        onClick={() => next(true)}
        className="absolute top-1/2 right-3 -translate-y-1/2 bg-black/60 text-white w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full text-base md:text-xl flex items-center justify-center transition-all duration-300 select-none hover:text-red-600"
      >
        &gt;
      </button>
    </div>
  );
};

export default ImageSlideshow;
