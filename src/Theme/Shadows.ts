import { alpha, type Shadows } from '@mui/material/styles';
import { BaseColors } from './Palette/Colors/BaseColors';

const shadow = (y: number, blur: number, opacity: number) =>
    `0 ${y}px ${blur}px ${alpha(BaseColors.black, opacity)}`;

// A flat look: surfaces are separated by borders, shadows only hint at overlap
export const SHADOWS = [
    'none',
    ...Array.from({ length: 7 }, () => shadow(1, 3, 0.08)),
    ...Array.from({ length: 17 }, () => shadow(4, 16, 0.12)),
] as Shadows;
