import React from 'react';
import {LowerThird, type LowerThirdProps} from './LowerThird';
import {KineticTitle, type KineticTitleProps} from './KineticTitle';
import {LogoBug, type LogoBugProps} from './LogoBug';

export type PlaygroundProps = {
  variant: 'lower-third' | 'kinetic-title' | 'logo-bug';
  lowerThird: LowerThirdProps;
  kineticTitle: KineticTitleProps;
  logoBug: LogoBugProps;
};

export const Playground: React.FC<PlaygroundProps> = ({
  variant,
  lowerThird,
  kineticTitle,
  logoBug
}) => {
  if (variant === 'lower-third') {
    return <LowerThird {...lowerThird} />;
  }

  if (variant === 'kinetic-title') {
    return <KineticTitle {...kineticTitle} />;
  }

  return <LogoBug {...logoBug} />;
};
