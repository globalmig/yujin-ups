import Container from "@/components/layout/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import SpecsTable from "@/components/ui/SpecsTable";
import { productContentMap } from "@/data/products/product-content";
import { productSpecsMap } from "@/data/products/product-specs";

interface ProductSpecsSectionProps { 
  categoryId: string;
  specKey?: string;
  titleOverride?: string;
  beforeTable?: React.ReactNode;
}

export default function ProductSpecsSection({ categoryId, specKey, titleOverride, beforeTable }: ProductSpecsSectionProps) {
  const { title } = productContentMap[categoryId].hero;
  const table = productSpecsMap[specKey ?? categoryId];

  return (
    <section id="specs" className="py-16 md:py-30 bg-white scroll-mt-20">
      <Container>
        <SectionTitle eyebrow="SPECIFICATIONS" title={titleOverride ?? `${title} 제품 사양`} description="모델별 상세 사양을 확인하세요." />
        {beforeTable}
        <SpecsTable table={table} />
        <p className="text-xs text-muted text-right mt-4">※ 상기 제품 사양은 성능 향상을 위해 <br className="lg:hidden"/>예고 없이 변경될 수 있습니다.</p>
      </Container>
    </section>
  );
}
