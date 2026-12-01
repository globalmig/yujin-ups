export interface RearConfigItem {
  number: number;
  label: string;
}

export interface ProductRearConfig {
  image: string;
  items: RearConfigItem[];
}

export const productRearConfigMap: Partial<Record<string, ProductRearConfig>> = {
  "three-single-ups": {
    image: "/image/products/SPT-100AK_three-single-ups/9_rear-config-cutout.png",
    items: [
      { number: 1, label: "방열구" },
      { number: 2, label: "DB9 통신 포트" },
      { number: 3, label: "전원 스위치" },
      { number: 4, label: "단자대" },
      { number: 5, label: "배선 인입구" },
      { number: 6, label: "이동용 바퀴" },
    ],
  },
};
