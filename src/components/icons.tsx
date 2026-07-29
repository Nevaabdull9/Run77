import Svg, { Circle, Path, Rect } from 'react-native-svg';

export type IconProps = {
  color: string;
  size?: number;
};

const stroke = {
  fill: 'none',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

export function PlayIcon({ color, size = 22 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Circle cx={12} cy={12} r={9} stroke={color} {...stroke} />
      <Path d="M3 12h18M12 3v18" stroke={color} {...stroke} />
    </Svg>
  );
}

export function CourtsIcon({ color, size = 22 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z" stroke={color} {...stroke} />
      <Circle cx={12} cy={10} r={2.5} stroke={color} {...stroke} />
    </Svg>
  );
}

export function ScanIcon({ color, size = 26 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M4 12h16"
        stroke={color}
        {...stroke}
        strokeWidth={2.2}
      />
    </Svg>
  );
}

export function RanksIcon({ color, size = 22 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4z" stroke={color} {...stroke} />
    </Svg>
  );
}

export function MeIcon({ color, size = 22 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Circle cx={12} cy={8} r={4} stroke={color} {...stroke} />
      <Path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" stroke={color} {...stroke} />
    </Svg>
  );
}

export function CardIcon({ color, size = 20 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Rect x={3} y={3} width={7} height={7} rx={1.5} stroke={color} {...stroke} />
      <Rect x={14} y={3} width={7} height={7} rx={1.5} stroke={color} {...stroke} />
      <Rect x={3} y={14} width={7} height={7} rx={1.5} stroke={color} {...stroke} />
      <Path d="M14 14h3v3h-3zM17 17h3v3h-3z" stroke={color} {...stroke} />
    </Svg>
  );
}
