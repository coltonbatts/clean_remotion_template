import {interpolate, spring} from 'remotion';

export const clampProgress = (frame: number, start: number, end: number) => {
  return interpolate(frame, [start, end], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });
};

export const springProgress = (
  frame: number,
  fps: number,
  delay = 0,
  damping = 100,
  stiffness = 180
) => {
  return spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: {
      damping,
      stiffness
    }
  });
};
