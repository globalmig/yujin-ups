import Image from "next/image";
import Container from "@/components/layout/Container";

interface AvrFeatureItem {
  title: string;
  desc: string;
}

interface AvrFeatureBlock {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  bgImage: string;
  items: AvrFeatureItem[];
  reverseLayout?: boolean;
}

const avrFeatureItems: AvrFeatureItem[] = [
  { title: "RMS 컨버터 IC 채택", desc: "출력전압 검출회로에 적용해 안정도가 우수" },
  { title: "저소음 설계", desc: "전산실 및 사무실에도 설치 가능" },
  { title: "0.048초 이내 응답속도", desc: "매우 빠른 전압 보정 속도" },
  { title: "저발열 고효율 설계", desc: "높은 효율을 유지하며 발열을 최소화" },
  { title: "반영구적 수명", desc: "기계적 마모나 소모 부품이 없음" },
  { title: "완벽한 서지·과전압 보호", desc: "서지 및 과전압, 저전압으로부터 완벽하게 보호" },
  { title: "간편한 유지보수", desc: "보수 점검이 필요없고 조작/운전이 간단" },
];

const avrFeatureBlocks: AvrFeatureBlock[] = [
  {
    eyebrow: "삼상복권 AVR",
    title: "정밀한 전압 제어와 완벽한 절연의 실현",
    description:
      "삼상복권 AVR은 입력 전압의 변동에도 RMS 컨버터 IC를 통한 정밀한 검출로 고안정 출력을 실현하는 제품입니다.",
    image: "/image/삼상복권avr.png",
    bgImage: "/image/products/AVR/삼상복권 배경.png",
    items: avrFeatureItems,
  },
  {
    eyebrow: "단상복권 AVR",
    title: "비교할 수 없는 안정성, 차세대 전력 보호 솔루션",
    description:
      "단상복권 AVR은 정밀한 제어와 반영구적 수명으로 소중한 설비를 완벽하게 보호합니다.",
    image: "/image/단상복권avr.png",
    bgImage: "/image/products/AVR/단상복권 배경.png",
    items: avrFeatureItems,
    reverseLayout: true,
  },
];

export default function ProductAvrFeaturesSection() {
  return (
    <>
      {avrFeatureBlocks.map(({ eyebrow, title, description, image, bgImage, items, reverseLayout }) => {
        const imageBlock = (
          <div className="relative w-full aspect-4/3 rounded-lg overflow-hidden">
            <Image
              src={image}
              alt={title}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-contain p-2 md:p-4"
            />
          </div>
        );

        const textBlock = (
          <div>
            <p className="text-xs text-yellow-400 font-bold tracking-widest uppercase mb-3">{eyebrow}</p>
            <h2 className="text-2xl md:text-[40px] font-bold text-white leading-snug mb-4">{title}</h2>
            <p className="text-lg md:text-xl text-white/70 leading-relaxed mb-8">{description}</p>

            <ul className="flex flex-col gap-4">
              {items.map(({ title: itemTitle, desc }) => (
                <li key={itemTitle} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full border border-white/30 text-white flex items-center justify-center text-xs shrink-0 mt-0.5">
                    ✓
                  </span>
                  <span className="text-sm text-white/70">
                    <b className="font-semibold text-white">{itemTitle}</b> — {desc}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        );

        return (
          <section key={eyebrow} className="relative py-16 md:py-30 overflow-hidden bg-navy-dark">
            <Image src={bgImage} alt="" fill sizes="100vw" quality={100} className="object-cover" />
            <div
              className={
                reverseLayout
                  ? "absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-l from-navy-dark/70 from-40% via-navy-dark/70 via-60% to-transparent"
                  : "absolute inset-0 bg-gradient-to-b lg:bg-gradient-to-r from-navy-dark from-40% via-navy-dark via-60% to-transparent"
              }
            />
            <Container className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
              {reverseLayout ? (
                <>
                  {textBlock}
                  {imageBlock}
                </>
              ) : (
                <>
                  {imageBlock}
                  {textBlock}
                </>
              )}
            </Container>
          </section>
        );
      })}
    </>
  );
}
