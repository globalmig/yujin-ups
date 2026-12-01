import Image from "next/image";
import Container from "@/components/layout/Container";
import SectionTitle from "@/components/ui/SectionTitle";

const fieldCaseGroups = [
  {
    label: "삼상복권 AVR",
    productImage: "/image/삼상복권avr.png",
    cases: [
      "/image/avr 현장설치사례 (1).png",
      "/image/avr 현장설치사례 (2).png",
    ],
  },
  {
    label: "단상복권 AVR",
    productImage: "/image/단상복권avr.png",
    cases: [
      "/image/avr 현장설치사례 (3).png",
      "/image/avr 현장설치사례 (4).png",
    ],
  },
];

export default function ProductAvrFieldCasesSection() {
  return (
    <section className="py-16 md:py-30 bg-surface">
      <Container>
        <SectionTitle
          eyebrow="FIELD INSTALLATION"
          title="현장설치 사례"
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {fieldCaseGroups.map(({ label, productImage, cases }) => (
            <div key={label} className="rounded-lg bg-white p-6 md:p-8 shadow-sm">
              <div className="flex items-center gap-4 mb-6">
                <div className="relative w-16 h-16 md:w-20 md:h-20 shrink-0 bg-surface rounded-md">
                  <Image src={productImage} alt={label} fill sizes="80px" className="object-contain p-1.5" />
                </div>
                <h3 className="text-lg md:text-xl font-bold text-navy">{label}</h3>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {cases.map((src) => (
                  <div key={src} className="relative w-full aspect-4/3 rounded-md overflow-hidden bg-surface">
                    <Image src={src} alt={`${label} 현장설치 사례`} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
