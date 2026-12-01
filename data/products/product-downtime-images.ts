export interface ProductDowntimeImages {
  serverRoom: string;
  surgery: string;
  infra: string;
  medical: string;
}

const set1: ProductDowntimeImages = {
  serverRoom: "/image/products/downtime/server-room-1.jpg",
  surgery: "/image/products/downtime/surgery-1.jpg",
  infra: "/image/products/downtime/infra-1.jpg",
  medical: "/image/products/downtime/medical-1.jpg",
};

const set2: ProductDowntimeImages = {
  serverRoom: "/image/products/downtime/default-server-room.png",
  surgery: "/image/products/downtime/default-surgery.png",
  infra: "/image/products/downtime/default-infra.png",
  medical: "/image/products/downtime/default-medical.png",
};

const set3: ProductDowntimeImages = {
  serverRoom: "/image/products/fields/server-room.jpg",
  surgery: "/image/products/downtime/surgery-3.jpg",
  infra: "/image/products/downtime/infra-3.jpg",
  medical: "/image/products/downtime/medical-3.jpg",
};

export const productDowntimeImagesMap: Partial<Record<string, ProductDowntimeImages>> = {
  "single-ups": set1,
  "three-single-ups": set2,
  "three-three-ups": set3,
};
