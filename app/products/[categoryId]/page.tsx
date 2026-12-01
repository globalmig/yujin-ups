import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import ProductDetailHero from "@/components/products/ProductDetailHero";
import ProductFeatureBar from "@/components/products/ProductFeatureBar";
import ProductWhyUsSection from "@/components/products/ProductWhyUsSection";
import ProductFeaturesSection from "@/components/products/ProductFeaturesSection";
import ProductAvrFeaturesSection from "@/components/products/ProductAvrFeaturesSection";
import ProductAvrFieldCasesSection from "@/components/products/ProductAvrFieldCasesSection";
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
  // server-ups는 app/products/server-ups 하위 정적 라우트(목록 + 모델별 상세)에서 전담합니다.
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

  // 부모 카테고리 접근 시 첫 번째 하위 카테고리로 리다이렉트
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
          <ProductAvrFieldCasesSection />
        </>
      ) : (
        <ProductFeaturesSection categoryId={categoryId} />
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
