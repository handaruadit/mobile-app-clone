import React from 'react';
import { View } from 'react-native';

import { mergeTailwindClass } from '@/lib/helper';

import Typography from '../Typography';

export type InputHorizontalContainerProps = {
  mainContent: React.ReactNode;
  secondaryContent: React.ReactNode;
  footerContent?: React.ReactNode;
  center?: boolean;
  noWrap?: boolean;
};
const InputHorizontalContainer = ({ mainContent, secondaryContent, footerContent, center, noWrap = false }: InputHorizontalContainerProps) => {
  const baseClass = `${center && 'items-center'} ${noWrap && 'max-sm:flex-row'}`;
  return (
    <View className={mergeTailwindClass('flex justify-between max-sm:flex-col max-sm:items-start', baseClass)}>
      <Typography className={`w-1/2 shrink-0 ${noWrap ? 'max-sm:w-1/2 pr-4' : ''}`}>{secondaryContent}</Typography>
      <View className={`w-1/2 grow-1 max-sm:w-full ${noWrap ? 'max-sm:w-1/2' : ''}`}>
        <Typography className="relative">{mainContent}</Typography>
        <Typography>{footerContent}</Typography>
      </View>
    </View>
  );
};

export default InputHorizontalContainer;
