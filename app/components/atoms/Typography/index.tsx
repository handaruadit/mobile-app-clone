import React from 'react';
import { Text } from 'react-native';
import { twMerge } from 'tailwind-merge';

type TypographyProps = {
  props?: any;
  children: React.ReactNode;
  className?: string;
};

export default function Typography({ children, className, ...props }: TypographyProps) {
  const combinedClass = twMerge('text-slate-500 dark:text-slate-200', className || '');
  return (
    <Text {...props} className={combinedClass}>
      {children}
    </Text>
  );
}
