import Image from "next/image";
import Container from "@/components/layout/Container";

const avrImages = [
  { src: "/image/products/AVR/2_product-intro.png", alt: "삼상복권 AVR 제품 특징" },
  { src: "/image/products/AVR/3_features.png", alt: "단상복권 AVR 제품 특징" },
];

export default function ProductAvrFeaturesSection() {
  return (
    <section className="py-16 md:py-30 bg-white">
      <Container className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
        {avrImages.map(({ src, alt }) => (
          <div key={src} className="relative w-full rounded-lg overflow-hidden">
            <Image src={src} alt={alt} width={1000} height={1674} sizes="(max-width: 1024px) 100vw, 50vw" className="w-full h-auto" />
          </div>
        ))}
      </Container>
    </section>
  );
}
