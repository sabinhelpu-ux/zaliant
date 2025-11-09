import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Carousel, CarouselApi, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ProductCard";
import { ProductsHeader } from "@/components/ProductsHeader";
import { mockProducts } from "@/lib/mockData";
import { cn } from "@/lib/utils";

export const ProductCarousel = () => {
  const [api, setApi] = useState<CarouselApi | null>(null);
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setSelected(api.selectedScrollSnap());
    api.on("select", onSelect);
    onSelect();
    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  return (
    <section className="relative py-16 md:py-20">
      <div className="container">
        <ProductsHeader />
        <Carousel
          setApi={setApi}
          opts={{ align: "center", loop: true, slidesToScroll: 1 }}
          className="relative mb-16"
        >
          <CarouselContent className="py-8">
            {mockProducts.map((product, idx) => (
              <CarouselItem key={product.id} className="basis-full sm:basis-1/2 lg:basis-1/3 px-4">
                <div
                  className={cn(
                    "transition-all duration-500 will-change-transform rounded-xl",
                    idx === selected
                      ? "scale-[1.03] md:scale-105 shadow-[0_4px_20px_hsl(var(--neon-blue)/0.15)]"
                      : "scale-95 opacity-95"
                  )}
                >
                  <ProductCard product={product} />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          <CarouselPrevious className="-left-12 md:-left-16" />
          <CarouselNext className="-right-12 md:-right-16" />
        </Carousel>

        <div className="text-center mt-6">
          <Button variant="hero" size="lg" asChild>
            <Link to="/products">View All Products</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProductCarousel;
