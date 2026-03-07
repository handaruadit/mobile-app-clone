import * as React from 'react';
import { View } from 'react-native';

import Typography from '@/components/atoms/Typography';

export type InputGroupProps = {
  id: string;
  label?: string;
  helperText?: string;
  error?: string;
  children?: React.ReactNode;
  rightLabelComponent?: React.ReactNode;
};

const InputGroupFooter = ({ helperText, error }: { error?: string; helperText?: string }) => {
  if (!helperText && !error) {
    return <></>;
  }

  return (
    <View className="mt-1">
      {helperText && <Typography className="text-xs text-slate-400">{helperText}</Typography>}
      {error && <Typography className="text-sm text-red-500">{error}</Typography>}
    </View>
  );
};

const InputGroupLabel = ({ label }: { label: string; id: string }) => {
  return <Typography className="block grow text-base font-normal text-slate-700 capitalize">{label}</Typography>;
};

const InputGroup = ({ id, label, helperText, error, children, rightLabelComponent }: InputGroupProps) => {
  return (
    <View>
      <View className="flex">
        {label && <InputGroupLabel id={id} label={label} />}
        {rightLabelComponent && <Typography className="ml-1">{rightLabelComponent}</Typography>}
      </View>
      <View className="relative mt-1 grow">{children}</View>
      <InputGroupFooter helperText={helperText} error={error} />
    </View>
  );
};

InputGroup.displayName = 'InputGroup';
InputGroupFooter.displayName = 'InputGroup.Footer';
InputGroupLabel.displayName = 'InputGroup.Label';

export default Object.assign(InputGroup, {
  Footer: InputGroupFooter,
  Label: InputGroupLabel
});
