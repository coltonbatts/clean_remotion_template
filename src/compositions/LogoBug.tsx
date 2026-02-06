import React from 'react';
import {AbsoluteFill, Img, useCurrentFrame} from 'remotion';
import {tokens} from '../design/tokens';
import {assets} from '../assets';

export type LogoBugProps = {
  logoSrc?: string;
  corner?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  scale?: number;
};

const cornerPosition: Record<NonNullable<LogoBugProps['corner']>, React.CSSProperties> = {
  'top-left': {top: tokens.spacing.lg, left: tokens.spacing.lg},
  'top-right': {top: tokens.spacing.lg, right: tokens.spacing.lg},
  'bottom-left': {bottom: tokens.spacing.lg, left: tokens.spacing.lg},
  'bottom-right': {bottom: tokens.spacing.lg, right: tokens.spacing.lg}
};

export const LogoBug: React.FC<LogoBugProps> = ({
  logoSrc = assets.logoMark,
  corner = 'top-right',
  scale = 1
}) => {
  const frame = useCurrentFrame();
  const cycle = (frame % tokens.duration.loop) / tokens.duration.loop;
  const pulse = 1 + Math.sin(cycle * Math.PI * 2) * 0.02;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: tokens.colors.bg,
        fontFamily: tokens.font.family
      }}
    >
      <div
        style={{
          position: 'absolute',
          ...cornerPosition[corner],
          width: 88,
          height: 88,
          borderRadius: tokens.radius.md,
          backgroundColor: tokens.colors.surface,
          border: `1px solid ${tokens.colors.border}`,
          display: 'grid',
          placeItems: 'center',
          transform: `scale(${pulse * scale})`
        }}
      >
        <Img src={logoSrc} style={{width: 52, height: 52}} />
      </div>
    </AbsoluteFill>
  );
};
