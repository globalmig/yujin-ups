import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import ProductDetailHero from "@/components/products/ProductDetailHero";
import ProductFeatureBar from "@/components/products/ProductFeatureBar";
import ProductWhyUsSection from "@/components/products/ProductWhyUsSection";
import ProductFeaturesSection from "@/components/products/ProductFeaturesSection";
import ProductAvrFeaturesSection from "@/components/products/ProductAvrFeaturesSection";
import ProductFieldCasesSection from "@/components/products/ProductFieldCasesSection";
import ProductRearConfigSection from "@/components/products/ProductRearConfigSection";
import ProductStrengthPointsSection from "@/components/products/ProductStrengthPointsSection";
import ProductSpecsSection from "@/components/products/ProductSpecsSection";
import ProductFieldsSection from "@/components/products/ProductFieldsSection";
import ProductLineupSection from "@/components/products/ProductLineupSection";
import ContactCtaBar from "@/components/products/ContactCtaBar";
import { categories, findCategory } from "@/lib/products";

interface Props {
  params: Promise<{ categoryId: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { categoryId } = await params;
  const category = findCategory(categoryId);
  if (!category) return {};

  const title = `${category.label} 제품소개`;
  const description = `유진전원시스템의 ${category.label} 제품을 소개합니다. 30년 기술력의 고품질 전원장치.`;
  const url = `https://www.upscom.co.kr/products/${categoryId}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title: `${title} | 유진전원시스템`, description, url },
  };
}

export async function generateStaticParams() {
  return categories
    .filter((cat) => cat.id !== "server-ups")
    .flatMap((cat) => {
      if (cat.children) {
        const childParams = cat.children.filter((c) => !c.href).map((c) => ({ categoryId: c.id }));
        return cat.selfPage ? [{ categoryId: cat.id }, ...childParams] : childParams;
      }
      return [{ categoryId: cat.id }];
    });
}

export default async function CategoryPage({ params }: Props) {
  const { categoryId } = await params;
  
  const topLevel = categories.find((c) => c.id === categoryId);
  if (topLevel?.children && !topLevel.selfPage) {
    redirect(`/products/${topLevel.children[0].id}`);
  }

  const category = findCategory(categoryId);
  if (!category) notFound();

  return (
    <>
      <ProductDetailHero categoryId={categoryId} />
      <ProductFeatureBar categoryId={categoryId} />
      <ProductWhyUsSection categoryId={categoryId} />
      {categoryId === "avr" ? (
        <>
          <ProductAvrFeaturesSection />
          <ProductFieldCasesSection
            images={[
              "/image/avr 현장설치사례 (1).png",
              "/image/avr 현장설치사례 (2).png",
              "/image/avr 현장설치사례 (3).png",
              "/image/avr 현장설치사례 (4).png",
            ]}
            description={
              <>
                24시간 안정적인 데이터 운용과 전력 품질 개선을 통해{" "}
                <span className="text-blue font-semibold">
                  &apos;설비 가동률 100% 달성 및 유지보수 비용 절감&apos;
                </span>
                을 실현합니다.
              </>
            }
          />
        </>
      ) : (
        <>
          <ProductFeaturesSection categoryId={categoryId} />
          {categoryId === "frequency" && (
            <ProductFieldCasesSection
              images={[
                "/image/products/NFS-2000_frequency/5_field-cases 1.png",
                "/image/products/NFS-2000_frequency/5_field-cases 2.png",
                "/image/products/NFS-2000_frequency/5_field-cases 3.png",
              ]}
              gridClassName="grid-cols-1 sm:grid-cols-3"
              description={
                <>
                  50Hz/60Hz 주파수 변환으로 수출입 설비와 특수 산업현장의{" "}
                  <span className="text-blue font-semibold">
                    &apos;안정적인 가동과 신뢰성 있는 전원 품질&apos;
                  </span>
                  을 지원합니다.
                </>
              }
            />
          )}
        </>
      )}
      <ProductRearConfigSection categoryId={categoryId} />
      {categoryId !== "avr" && <ProductStrengthPointsSection categoryId={categoryId} />}
      <ProductSpecsSection categoryId={categoryId} />
      <ProductFieldsSection categoryId={categoryId} />
      <ProductLineupSection />
      <ContactCtaBar />
    </>
  );
}
