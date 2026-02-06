import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {tokens} from '../design/tokens';
import {clampProgress} from '../lib/animation';

export type KineticTitleProps = {
  title: string;
  accentColor?: string;
};

export const KineticTitle: React.FC<KineticTitleProps> = ({
  title,
  accentColor = tokens.colors.accent
}) => {
  const frame = useCurrentFrame();
  const words = title.trim().split(/\s+/);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: tokens.colors.bg,
        color: tokens.colors.textPrimary,
        fontFamily: tokens.font.family,
        justifyContent: 'center',
        padding: tokens.spacing.xxl,
        gap: tokens.spacing.sm
      }}
    >
      {words.map((word, wordIndex) => {
        const wordStart = wordIndex * 5;
        const wordEnter = interpolate(clampProgress(frame, wordStart, wordStart + 24), [0, 1], [0, 1], {
          easing: tokens.easing.enter
        });

        return (
          <div
            key={`${word}-${wordIndex}`}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 2,
              transform: `translateY(${interpolate(wordEnter, [0, 1], [26, 0])}px)`,
              opacity: wordEnter
            }}
          >
            {word.split('').map((char, charIndex) => {
              const charStart = wordStart + charIndex * 2;
              const charEnter = interpolate(
                clampProgress(frame, charStart, charStart + 16),
                [0, 1],
                [0, 1],
                {
                  easing: tokens.easing.soft
                }
              );
              const rotate = interpolate(charEnter, [0, 1], [6, 0]);
              const lift = interpolate(charEnter, [0, 1], [18, 0]);

              return (
                <span
                  key={`${word}-${charIndex}`}
                  style={{
                    display: 'inline-block',
                    fontSize: tokens.font.size.xl,
                    fontWeight: tokens.font.weight.heavy,
                    lineHeight: 0.95,
                    letterSpacing: -1.4,
                    transform: `translateY(${lift}px) rotate(${rotate}deg)`,
                    color: wordIndex % 2 === 0 ? tokens.colors.textPrimary : accentColor
                  }}
                >
                  {char}
                </span>
              );
            })}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
