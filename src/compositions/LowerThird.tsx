import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {tokens} from '../design/tokens';
import {clampProgress} from '../lib/animation';

export type LowerThirdProps = {
  name: string;
  subtitle: string;
  accentColor?: string;
};

export const LowerThird: React.FC<LowerThirdProps> = ({
  name,
  subtitle,
  accentColor = tokens.colors.accent
}) => {
  const frame = useCurrentFrame();

  const enter = interpolate(clampProgress(frame, 0, tokens.duration.slow), [0, 1], [0, 1], {
    easing: tokens.easing.enter
  });

  const opacity = enter;
  const translateY = interpolate(enter, [0, 1], [28, 0], {
    easing: Easing.out(Easing.cubic)
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: tokens.colors.bg,
        color: tokens.colors.textPrimary,
        fontFamily: tokens.font.family,
        justifyContent: 'flex-end',
        padding: tokens.spacing.xl
      }}
    >
      <div
        style={{
          opacity,
          transform: `translateY(${translateY}px)`,
          width: 920,
          maxWidth: '100%',
          borderRadius: tokens.radius.lg,
          border: `1px solid ${tokens.colors.border}`,
          backgroundColor: tokens.colors.surface,
          padding: `${tokens.spacing.md}px ${tokens.spacing.lg}px`,
          display: 'grid',
          gap: tokens.spacing.sm
        }}
      >
        <div
          style={{
            width: 88,
            height: 4,
            borderRadius: 999,
            backgroundColor: accentColor
          }}
        />
        <div
          style={{
            fontSize: tokens.font.size.lg,
            fontWeight: tokens.font.weight.bold,
            lineHeight: 1
          }}
        >
          {name}
        </div>
        <div
          style={{
            fontSize: tokens.font.size.md,
            fontWeight: tokens.font.weight.medium,
            color: tokens.colors.textSecondary,
            letterSpacing: 0.2
          }}
        >
          {subtitle}
        </div>
      </div>
    </AbsoluteFill>
  );
};
