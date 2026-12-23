import type { ImageMetadata } from 'astro';
import { alts, type PhotoName } from '../data/photos';

const photoFiles = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.jpg', { eager: true });
const drawingFiles = import.meta.glob<{ default: ImageMetadata }>('../assets/drawings/*.webp', { eager: true });

export const photo = (name: PhotoName) => photoFiles[`../assets/photos/${name}.jpg`].default;
export const drawing = (name: string) => drawingFiles[`../assets/drawings/${name}.webp`].default;
export const alt = (name: PhotoName) => alts[name];
export const widthsFor = (img: ImageMetadata, max = 2400) => [...new Set([480, 800, 1200, 1600, 2000, 2400].filter((w) => w <= Math.min(max, img.width)))];
