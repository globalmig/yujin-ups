import type { ReactNode } from "react";
import Image from "next/image";
import Container from "@/components/layout/Container";
import SectionTitle from "@/components/ui/SectionTitle";

interface ProductFieldCasesSectionProps {
  images: string[];
  description: ReactNode;
  gridClassName?: string;
}

export default function ProductFieldCasesSection({
  images,
  description,
  gridClassName = "grid-cols-2 lg:grid-cols-4",
}: ProductFieldCasesSectionProps) {
  return (
    <section className="py-16 md:py-30 bg-surface">
      <Container>
        <SectionTitle eyebrow="FIELD INSTALLATION" title="현장설치 사례" description={description} />

        <div className={`grid ${gridClassName} gap-4 md:gap-5`}>
          {images.map((src) => (
            <div key={src} className="relative w-full aspect-3/4 rounded-lg overflow-hidden bg-white">
              <Image src={src} alt="현장설치 사례" fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
