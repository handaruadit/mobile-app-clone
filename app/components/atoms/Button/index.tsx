import React, { ReactNode } from 'react';
import { GestureResponderEvent, TouchableOpacity, View } from 'react-native';

import { mergeTailwindClass } from '@/lib/helper';

import Typography from '../Typography';
import Spinner from '@/components/atoms/Spinner';
import { ITextSize, ITextWeight } from '@/components/atoms/Typography/interface';

import { ButtonColor, getButtonColor } from './interface';

type Props = {
  label?: string;
  padding?: 'md' | 'lg' | 'xl';
  icon?: ReactNode;
  fullWidth?: boolean;
  loading?: boolean;
  disabled?: boolean;
  color?: ButtonColor;
  weight?: ITextWeight;
  fontSize?: ITextSize;
  onPress?: (e?: GestureResponderEvent) => void;
};

export default function Button({
  label,
  icon,
  fullWidth = false,
  padding = 'lg',
  color = 'primary',
  loading = false,
  disabled = false,
  weight = 'medium',
  fontSize = 'base',
  onPress = () => {}
}: Props) {
  const colorClasses = getButtonColor(color);
  const paddingClass =
    (padding === 'md' && 'py-0.5 px-3 rounded-md') || (padding === 'lg' && 'py-2 px-4 rounded-lg') || (padding === 'xl' && 'py-2 px-5 md:px-9 rounded-lg');
  const widthClass = fullWidth ? 'w-full' : 'w-fit';
  const baseClass = `
    ${colorClasses} drop-shadow-sm flex justify-center items-center
    focus:outline-none disabled:bg-slate-200/70 disabled:cursor-not-allowed
    hover:shadow-bottom-sm hover:shadow-slate-300
  `;

  return (
    <TouchableOpacity
      className={`${paddingClass} ${widthClass} ${baseClass} ${disabled && 'bg-slate-200/70 cursor-not-allowed'}`}
      onPress={onPress}
      disabled={disabled}
    >
      <View className="flex flex-row items-center justify-center gap-2">
        {loading ? (
          <Spinner reverse noMargin />
        ) : (
          <>
            {icon}
            <Typography
              className={mergeTailwindClass(
                !(disabled || color === 'neutral' || color === 'white') ? 'text-slate-50' : disabled ? 'text-slate-500' : '',
                `flex justify-center items-center text-center gap-1 text-${fontSize} font-${weight}`
              )}
            >
              {label}
            </Typography>
          </>
        )}
      </View>
    </TouchableOpacity>
  );
}
