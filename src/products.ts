import { Product } from './types';

export const products: Product[] = [
  {
    id: 'p-robot-sentinel',
    name: 'Eco-Sentinel v2.0 STEM Robot Kit',
    price: 189.00,
    originalPrice: 245.00,
    discount: '23% OFF',
    description: 'Engineer the future with our most advanced STEM kit yet. Built entirely from reclaimed high-grade industrial polymers and e-waste aluminum, the Eco-Sentinel v2.0 offers professional-grade robotics education with zero environmental footprint.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAWjRxDky1ZGD5mQs9ah5asZcdAj_oGqVV0Mv09yMnok7IH1GeHn7Pcrmlo-VRSqZoIu0LhsBtDGZ6LTjiyj_ROHxxciNiBi59_Gx1j5bJhMWBL9Gk1vSwia0dq_duIxfFcx4ttZozGwYy-BaIVdlcJ523vS0A7egiqrVtIlqenZRixxULQEi58FAMNKP2JU4D4DhHFRAkscxCESh1_n_RB3CBfaRAc0fOn9bubCBw5LB5fwDcPSGxqvOQZw2q4x3DuVTrGX51UkQ',
    category: 'Educational Unit',
    rating: 4.8,
    reviewsCount: 124,
    status: 'Ready to Ship',
    materials: ['Reclaimed PLA', 'E-Waste Aluminum', 'Recycled PCB'],
    tag: 'New Release',
    specs: {
      'Microcontroller': 'EcoCore™ AR-1 (Fully Programmable)',
      'Material Origin': '85% Recycled PCB, 15% Reclaimed PLA',
      'Sensors Included': 'Ultrasonic Distance, IR Path Finder, Ambient Light',
      'Power Source': 'USB-C Rechargeable Li-Ion (Removable)',
      'Software Compatibility': 'Python, C++, Scratch (Block-based)'
    },
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAWjRxDky1ZGD5mQs9ah5asZcdAj_oGqVV0Mv09yMnok7IH1GeHn7Pcrmlo-VRSqZoIu0LhsBtDGZ6LTjiyj_ROHxxciNiBi59_Gx1j5bJhMWBL9Gk1vSwia0dq_duIxfFcx4ttZozGwYy-BaIVdlcJ523vS0A7egiqrVtIlqenZRixxULQEi58FAMNKP2JU4D4DhHFRAkscxCESh1_n_RB3CBfaRAc0fOn9bubCBw5LB5fwDcPSGxqvOQZw2q4x3DuVTrGX51UkQ',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBnT810ulLZ-9cg5n-9T0TDHXd0rK1l3oXeaI_GYW0T_Bt83vVCGNmkNljsYfUcqwj4_OhMdmgCtcmMhoLfhp-PG1AVTrqRe3LLJb4aaA1meSQbi12DhH4AYW3M3iADNtcCiplEv0IX2pWcnMLxDHuotaUb4ITZ07r5ZAk_2pHoB6Q-x1z8J5e482xL8p6JGbv5MgaHS7dK5zp2U3OH34gnQvnPdWBdoDhSY3YCAt6Dv0I5VzupBHvFZQxf4QyuiCuMUAjnHn7p6w',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAFN2DCfnTWI28VSFyu1zfx4v7YuFn8NZjgvOlql7HPyuLZJykNE4gz1tZ6bFejfYdIrqBpfUjtU4yIMzKZKQGURKmX71NwTkoAte_5GrzfqG34UBc5wamOocYouC4HvhxbnFS6WACY_ZhZsDQLANmKdTDqFoJNnvzKsYeOLqcKe77f_iPmiBhs0rgzWU-Kg7Y9D7XgmO4SJ7q2lEBE73SpkN1EiwdmwfJe6OSuVnEFs7htsW5iD6MgEiOaoEoa-vcNLZ6U46BrJg',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBg7y_70rc8WSxgi5elMLPsy7xEIOWkJlbTFc3D8NYueaung_XUN9glsMoKxEmryf7ZpBXeRaye59arUJodNpB_4XuEjfcJT5SlXX1D49OkTa0fheSHJb8JnVRdIed4lYlO2dR54eGdTTDwmuaY-4xYfrTPjm4JTUuQ9WPPzHRAVT8SMWU2MH3T-NZ6ypRIpmhY5KGGYnH0_sy9FQhio6lbI56aU6cHK2oexC5WIV1uhc3cPNw8RE4r9Nt9OYNVJ5vo_HactZrYvA'
    ]
  },
  {
    id: 'p-nano',
    name: 'EcoCycle Nano Desk',
    price: 4250,
    originalPrice: 4999,
    discount: '15% OFF',
    description: 'The ultimate benchtop system for boutique electronics repair and component reclamation. Easily separate and sort delicate components on a desk-friendly scale.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA-KHyE_lgnfQy-kjfS8wqm7RfWxZQdFao-N7qFtTeREzWrPRmeJaxmD3yYxWvRt3rmbvfKfPs2zzLBfPYN3cRVZ_gMbaCLB92hqkBI08BrZexUoYQf6roJ1Cj2vajOxloLw4gfc5K11J4TMa0-aA5s9VTWxNWv7zXb99Fx8ipolnjp7E5iZekBH2cAaBGzO0AkYRpMX2MsIDZ3L7iXnTpYCrweh9i8kLbKh9UdiKSS7ehIXBIWB1I3r2sINV3G17T2IT4VBcPaLw',
    category: 'Industrial Series',
    rating: 4.7,
    reviewsCount: 19,
    status: 'Ready to Ship',
    materials: ['Copper', 'Cobalt', 'Silicon'],
    tag: 'In Stock',
    specs: {
      'Daily Capacity': '50kg raw material',
      'Power Consumption': '1.2 kW/h standard load',
      'Filtration Level': 'HEPA H14 Zero-toxic venting',
      'Recovery Purity': 'Up to 98.5% silicon/copper separation',
      'Interface': '7-inch color touch screen'
    }
  },
  {
    id: 'p-flux8',
    name: 'Flux-8 Modular Cell',
    price: 12900,
    originalPrice: 14500,
    discount: '11% OFF',
    description: 'Expandable processing cell designed for growing facilities. Adds 500kg daily capacity. Featuring seamless linking protocols for multi-unit synchronized processing.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCzjFaCWtyzIfasTyjIjwKScy9vUHDDAXuFbZ7jcMz_rvjsJ6_YHmW3qD_K2-syN0wwurt6FQiU4elf3zE_pvKy9wSnVudhIuA7WSMLzMzRiV8NwEfsLBVdTWGURmJgk9R4XIg8VPi1KD9CMz47BM6lf8xgt6aopItTgEeiEToWgYABZHmj4DCuKU5UawQvWXrsBMnpPINAWBfn-sCcOBt0aOh6o519lJ2ieAB6EcuC8DcxMY-NGrH7Q8MD5DzevQljgZ5Au40OMA',
    category: 'Industrial Series',
    rating: 4.9,
    reviewsCount: 34,
    status: 'Ready to Ship',
    materials: ['Gold', 'Copper', 'Cobalt'],
    tag: 'Featured',
    specs: {
      'Daily Capacity': '500kg throughput',
      'Power Consumption': '3.8 kW/h standard load',
      'Filtration Level': 'HEPA H14 & Carbon Scrubber',
      'Modularity': 'Up to 8 cells synchronized',
      'Form Factor': 'Standard pallet size, fork-lift ready'
    }
  },
  {
    id: 'p-titan',
    name: 'Titan S-Series Platform',
    price: 38000,
    originalPrice: 42000,
    discount: '10% OFF',
    description: 'Industrial-grade sorting platform with AI-vision for precious metal identification. Best-in-class recovery throughput for large-scale operations and national recyclers.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDUiCnj1PhMxDXR-N5XUEoxJEv0SapM0SW07apPdi4kuAfQ1Cz1Isp6hVn_CXNIDKZtw1XqO5jATNEMTUYTlbkp6jygv1MgyKsvztLYV4tJbkucDAJvCjNizZt_pqNKEEK1_sf5kjV_rD4sBNab8s4Zu0NGU0b6qPQyOKR0mRehmbPJvaCJiLrXSt-wDe9S22YWA0fjDMQZ6AkGUsuPwL2NFix278NyceJGnq83vZ_7L48Tkb_Yky9bdC9mXyFj7QQlxU93WifTvA',
    category: 'Industrial Series',
    rating: 5.0,
    reviewsCount: 52,
    status: 'Limited Stock',
    materials: ['Gold', 'Silicon', 'Cobalt', 'Copper'],
    tag: 'Backorder',
    specs: {
      'Daily Capacity': '2,000kg high-throughput',
      'Power Consumption': '12.5 kW/h standard load',
      'AI Scanner Speed': '120 frames/sec material sorting',
      'Isolation Grade': 'Full enclosure, soundproofed',
      'Ecosystem Support': 'Includes EcoCore AI Suite 2024 license'
    }
  },
  {
    id: 'ind-aureus',
    name: 'Aureus Extractor Pro 5',
    price: 12499,
    originalPrice: 15000,
    discount: '16% OFF',
    description: 'Advanced precious metal recovery unit using proprietary bio-leaching technology for maximum gold extraction.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCx68GH1CDN0OG8nF8VN6u5byJ-vBoHh-Pib11Wlgei6RnN56UKGAYCzZZZGKSFBa6OI6c4pIlA1-gqNN1QZq08N-6d7yzabRkukB2K1ZRxvPINFGR_EPjKD2FTqYq7MRiyyQ0V1FQdlSpzmDhpKdDV40oAIFktfmgcrDB8dKTh6HMqwLUOKFqblluKnfi0_o6ajn902oJBiVoX2OhA3gkiRoTJN51TG1woE601PZ1UUFFf6yyUx8YGxgmaiDt2mqzPeMD_rQCafA',
    category: 'Precision',
    rating: 4.9,
    reviewsCount: 38,
    status: 'Ready to Ship',
    materials: ['Gold', 'Copper'],
    tag: 'Refurbished',
    specs: {
      'Precious Metal Type': 'Gold, Silver, Platinum',
      'Extraction Accuracy': '99.98% purity',
      'Daily Throughput': '250kg e-waste concentrate',
      'Chemical Agents': '100% organic bio-agents',
      'Monitoring': 'Integrated digital pH and purity meters'
    }
  },
  {
    id: 'ind-cortex',
    name: 'Cortex Shredder v2',
    price: 8250,
    originalPrice: 9500,
    discount: '13% OFF',
    description: 'Precision component separation with integrated air-filtering to ensure zero-toxic release during the shredding process.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDCtLD00_Ko23yN_rQawXMkBGGN6c8UANKUjOr4X8JfYBi5uLVD5afnxKWoygOHXgf5JQbbEx-AdIjibGi1XMmzTO3990nlYmQaDHUh2AwFODjVa4oCuX9VYzSO8bPKq2yFp4F1oa8N7R1Yc1AnIw-cSOyxgXO4UJYkUv1sr-nntLJjVGFeyYMez0ehc7Tjyhn385ZRYzpReMN6xWGY-x4NVdCwSTa0ECvAHNZNw2DwlF4q0qveP7ysw6f2DyftTkZXUPrZqRTHAA',
    category: 'Industrial Series',
    rating: 5.0,
    reviewsCount: 16,
    status: 'Ready to Ship',
    materials: ['Cobalt', 'Silicon'],
    tag: 'New Arrival',
    specs: {
      'Shred Size': 'Adjustable 2mm - 12mm',
      'Chamber Piston Force': '45kN high torque',
      'Noise Level': '< 68 dB fully closed',
      'Blade Lifespan': '3,000 operational hours before turn',
      'Venting Filtration': 'Sub-micron particulate capturer'
    }
  },
  {
    id: 'ind-solaris',
    name: 'Solaris Refiner Unit',
    price: 24900,
    originalPrice: 28000,
    discount: '11% OFF',
    description: 'Specialized thermal reactor for purifying reclaimed silicon to 99.9% purity for secondary photovoltaic manufacturing.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCC4r2kkyKpoAX32ekIOZrgJZKqZN78bG59DwStwLTc1q7FnhpgxTqovJNbUeYu-J6QfjkIFBgA2UMZSrJRR_Y31JoR3qRTT4B-3e3PbzkWWbUTOA0C5nu2_KIVODQCLm1mHxIYsUmKrzF1nkXxcq0ztsvkJSGMnlcgHoQvRyKx2wK2frL-p8ETfFgR23u12UzlcE7XJszKy2escfUpB0P08-3b8yXDjHkD3akcFxMXgMevoL58___6x7HZMA4usbMUETFHJkVvWQ',
    category: 'Precision',
    rating: 4.7,
    reviewsCount: 22,
    status: 'Limited Stock',
    materials: ['Silicon'],
    tag: 'Limited Stock',
    specs: {
      'Purification Standard': 'PV-Grade 99.99%',
      'Maximum Temperature': '1420 °C fully controlled',
      'Inert Gas Flow': 'Argon protective atmosphere',
      'Cooling Time': 'Accelerated nitrogen-loop, 45 mins',
      'Control System': 'PLC intelligent thermal cycle'
    }
  },
  {
    id: 'ind-sorting',
    name: 'Sorting Arm Alpha-G',
    price: 18700,
    originalPrice: 21000,
    discount: '10% OFF',
    description: 'AI-driven robotic arm for hyper-accurate sorting of discarded electronic components by material composition.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDeKTbFviODn_5vZeFMxq3tVZNHzhcAtuYhhWkS2uvyBSPzBx0z2sqNfXtPRQS0RY43aMZuUpXZ37vZmWAr2R_1hvPHyNNkA_g3bwP8zYP5Hd5kHF6R8SfmsSjclOenU6d75c6mulIEQfHtq35ql2vH5KciSF3BloZpiXvy-zu3-jInvzLrqtTOn-E1DNmMs_iAukojaCSvTtlZqc_qBP5Q6pXCaRc3AF2blF3xr_9JJxXGlZ82fnNWUbrSiigFTVk9KT36SswLYw',
    category: 'Precision',
    rating: 4.8,
    reviewsCount: 41,
    status: 'Ready to Ship',
    materials: ['Copper', 'Cobalt'],
    tag: 'Eco-Certified',
    specs: {
      'Sorting Speed': '140 items/minute on active belt',
      'Arm Degrees of Freedom': '6-Axis articulated',
      'Vision Core': 'Spectrometric high-speed analyzer',
      'Accuracy Offset': '< 0.05 mm calibration accuracy',
      'Power Feed': 'Standard 24V industrial bus'
    }
  },
  {
    id: 'ind-tray',
    name: 'Material Feed Tray L',
    price: 1200,
    originalPrice: 1400,
    discount: '14% OFF',
    description: 'Large capacity material feed trays for continuous throughput in high-volume recycling facilities.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCHOHaaDgjYvQtF69Vrn9jLNjXBGNUdpQIorN2EL2OntC6gD01uM8CIrmrMy52kZj1h8NPtxIlGSk0tQ7C2bB1PCzMjEjkH9nx5s0tPLaJiqII14mcwG7B_CgY-X5Xq-DEKjfwGiyNN30Lx-r5jmRZqEnYB7X8zG1YIb6PAHuYPYLSAdmGJgv5hc45XkIORUY7KLveL_OFsZadeNt13E9e8af8QS9QrvQtyNb5oqh-1o9Eg5Qvlr5T49iRVhJIFqqI9pgNHpJDJJg',
    category: 'Industrial Series',
    rating: 4.6,
    reviewsCount: 14,
    status: 'Ready to Ship',
    materials: ['Copper'],
    tag: 'Standard Accessory',
    specs: {
      'Tray Volume': '180 liters continuous flow',
      'Vibration Speed': 'Variable 0 - 3000 rpm electronic control',
      'Material': 'High-performance recycled HDPE',
      'Wear Resistance': 'Heavy-duty certified, 10-year design life',
      'Compatibility': 'Universal connection points for Series-X and Flux cells'
    }
  },
  {
    id: 'ind-scanner',
    name: 'Spectro Scanner X',
    price: 5400,
    originalPrice: 6200,
    discount: '12% OFF',
    description: 'Handheld XRF analyzer for immediate identification of toxic heavy metals and precious materials in e-waste.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB-VYFla4nP-KD6t61YKXm3R_nWPAb2JWjTGoXEu2bfekPfU_qTq5vIZjfnLF3Pax7Rzt5jnXsRU4wDWIG56hLMHgQd1jdzRdAVDoC-zmZ2x72XGWtPlXP7069ixq_D_5A1wr-NjqtHnN8ilu-T85NE2l893Lh_SGtqq8fCqt0a3zQZKM5SSpviM7dpgV7BlzUmTIqz8bF0Djf56Lk7eMdFqEuoDOh5XzMYbMSaipOZm9T6DPMMxX21GgDyscBMKyGuL5X3Abj7WQ',
    category: 'Precision',
    rating: 4.9,
    reviewsCount: 29,
    status: 'Ready to Ship',
    materials: ['Gold', 'Silicon'],
    tag: 'Inspection Tool',
    specs: {
      'Detection Type': 'X-Ray Fluorescence spectrometer',
      'Elements Analyzed': 'Au, Ag, Cu, Co, Pb, Cd, Hg, Si',
      'Measurement Time': '3 seconds rapid read',
      'Battery Life': '12 hours continuous handheld scan',
      'Data Sharing': 'Wi-Fi / Bluetooth telemetry logs'
    }
  }
];
