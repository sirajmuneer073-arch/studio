export interface HardwareItem {
  id: string;
  name: string;
  score: number; // 0-100 normalized score for performance comparison
}

export const CPUS: HardwareItem[] = [
  { id: 'i9-14900k', name: 'Intel Core i9-14900K', score: 98 },
  { id: 'i9-13900k', name: 'Intel Core i9-13900K', score: 95 },
  { id: 'i7-14700k', name: 'Intel Core i7-14700K', score: 88 },
  { id: 'i7-13700k', name: 'Intel Core i7-13700K', score: 85 },
  { id: 'i5-14600k', name: 'Intel Core i5-14600K', score: 75 },
  { id: 'r9-7950x3d', name: 'AMD Ryzen 9 7950X3D', score: 96 },
  { id: 'r7-7800x3d', name: 'AMD Ryzen 7 7800X3D', score: 94 },
  { id: 'r9-7900x', name: 'AMD Ryzen 9 7900X', score: 87 },
  { id: 'r7-7700x', name: 'AMD Ryzen 7 7700X', score: 80 },
  { id: 'r5-7600x', name: 'AMD Ryzen 5 7600X', score: 70 },
];

export const GPUS: HardwareItem[] = [
  { id: 'rtx-4090', name: 'NVIDIA GeForce RTX 4090', score: 100 },
  { id: 'rtx-4080-super', name: 'NVIDIA GeForce RTX 4080 Super', score: 88 },
  { id: 'rtx-4070-ti-super', name: 'NVIDIA GeForce RTX 4070 Ti Super', score: 75 },
  { id: 'rtx-4060-ti', name: 'NVIDIA GeForce RTX 4060 Ti', score: 45 },
  { id: 'rx-7900-xtx', name: 'AMD Radeon RX 7900 XTX', score: 85 },
  { id: 'rx-7900-xt', name: 'AMD Radeon RX 7900 XT', score: 78 },
  { id: 'rx-7800-xt', name: 'AMD Radeon RX 7800 XT', score: 62 },
  { id: 'rx-7600', name: 'AMD Radeon RX 7600', score: 38 },
];

export const RESOLUTIONS = [
  { id: '1080p', name: '1920x1080', weight: 1.0 },
  { id: '1440p', name: '2560x1440', weight: 0.7 },
  { id: '4k', name: '3840x2160', weight: 0.4 },
];

export const RAM_OPTIONS = [8, 16, 32, 64, 128];
