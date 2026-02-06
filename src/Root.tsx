import React from 'react';
import {Composition} from 'remotion';
import {LowerThird, type LowerThirdProps} from './compositions/LowerThird';
import {KineticTitle, type KineticTitleProps} from './compositions/KineticTitle';
import {LogoBug, type LogoBugProps} from './compositions/LogoBug';
import {Playground, type PlaygroundProps} from './compositions/Playground';

const lowerThirdDefaults: LowerThirdProps = {
  name: 'Jordan Lee',
  subtitle: 'Senior Producer'
};

const kineticDefaults: KineticTitleProps = {
  title: 'Quarterly Update',
  accentColor: '#4f8cff'
};

const logoBugDefaults: LogoBugProps = {
  corner: 'top-right',
  scale: 1
};

const playgroundDefaults: PlaygroundProps = {
  variant: 'lower-third',
  lowerThird: lowerThirdDefaults,
  kineticTitle: kineticDefaults,
  logoBug: logoBugDefaults
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="LowerThird"
        component={LowerThird}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={lowerThirdDefaults}
      />
      <Composition
        id="KineticTitle"
        component={KineticTitle}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={kineticDefaults}
      />
      <Composition
        id="LogoBug"
        component={LogoBug}
        durationInFrames={240}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={logoBugDefaults}
      />
      <Composition
        id="Playground"
        component={Playground}
        durationInFrames={240}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={playgroundDefaults}
      />
    </>
  );
};
