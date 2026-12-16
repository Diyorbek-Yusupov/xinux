"use client";

import { useCallback, useEffect, useState } from "react";
import { ImageZoom } from "nextra/components";
import type { EmblaCarouselType } from "embla-carousel";
import useEmblaCarousel from "embla-carousel-react";
import Logo from "@/components/Logo";

interface ImageSliderProps {
  images?: string[];
}

export default function ImageSlider({ images }: ImageSliderProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false });
  const { selectedIndex, scrollSnaps, onDotButtonClick } =
    useDotButton(emblaApi);
  if ((images?.length ?? 0) === 0) {
    return (
      <div className="flex h-96 flex-col items-center justify-center grayscale-25">
        <Logo className="size-16" />
        <p className="text-(--subtle)">Rasmlar yo'q</p>
      </div>
    );
  }
  return (
    <div>
      <div className="relative overflow-hidden" ref={emblaRef}>
        <div className="flex touch-pan-y touch-pinch-zoom">
          {images?.map((img) => (
            <div
              key={img}
              className="flex min-w-0 flex-[0_0_100%] items-center justify-center"
            >
              <ImageZoom
                src={img}
                alt="Image"
                className="block max-h-[60dvh] rounded-lg object-contain"
                placeholder="blur"
              />
            </div>
          ))}
        </div>
        {scrollSnaps.length > 1 && (
          <div className="absolute inset-x-0 bottom-1 z-10 flex flex-wrap justify-center px-2 sm:bottom-4">
            {scrollSnaps.map((_, index) => (
              <button
                type="button"
                className="cursor-pointer p-2 sm:p-3"
                key={index}
                onClick={() => onDotButtonClick(index)}
              >
                <span
                  className={`block size-2.5 rounded-full border border-(--muted) transition-colors sm:size-4 ${index === selectedIndex ? "bg-(--fg)" : "bg-(--bg)"}`}
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

interface UseDotButtonType {
  selectedIndex: number;
  scrollSnaps: number[];
  onDotButtonClick: (index: number) => void;
}

function useDotButton(
  emblaApi: EmblaCarouselType | undefined,
): UseDotButtonType {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const onDotButtonClick = useCallback(
    (index: number) => {
      if (!emblaApi) return;
      emblaApi.scrollTo(index);
    },
    [emblaApi],
  );

  const onInit = useCallback((emblaApi: EmblaCarouselType) => {
    setScrollSnaps(emblaApi.scrollSnapList());
  }, []);

  const onSelect = useCallback((emblaApi: EmblaCarouselType) => {
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;

    onInit(emblaApi);
    onSelect(emblaApi);

    emblaApi.on("reInit", onInit).on("reInit", onSelect).on("select", onSelect);

    return () => {
      emblaApi
        .off("reInit", onInit)
        .off("reInit", onSelect)
        .off("select", onSelect);
    };
  }, [emblaApi, onInit, onSelect]);

  return {
    selectedIndex,
    scrollSnaps,
    onDotButtonClick,
  };
}
