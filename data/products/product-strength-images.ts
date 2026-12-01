export interface ProductStrengthImages {
  zeroTransfer: string;
  intelligentControl: string;
  compact: string;
  sineWave: string;
}

const set1: ProductStrengthImages = {
  zeroTransfer: "/image/products/strength/zero-transfer-1.jpg",
  intelligentControl: "/image/products/strength/intelligent-control-1.jpg",
  compact: "/image/products/strength/compact-1.jpg",
  sineWave: "/image/products/strength/sine-wave-1.jpg",
};

const set2: ProductStrengthImages = {
  zeroTransfer: "/image/products/strength/zero-transfer-2.jpg",
  intelligentControl: "/image/products/strength/intelligent-control-2.jpg",
  compact: "/image/products/strength/compact-2.jpg",
  sineWave: "/image/products/strength/sine-wave-2.jpg",
};

const set3: ProductStrengthImages = {
  zeroTransfer: "/image/products/strength/zero-transfer-3.jpg",
  intelligentControl: "/image/products/strength/intelligent-control-3.jpg",
  compact: "/image/products/strength/compact-3.png",
  sineWave: "/image/products/strength/sine-wave-3.jpg",
};

export const productStrengthImagesMap: Partial<Record<string, ProductStrengthImages>> = {
  "single-ups": set1,
  "three-single-ups": set2,
  "three-three-ups": set3,
};
