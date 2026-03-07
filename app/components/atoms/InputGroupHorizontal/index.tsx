import * as React from 'react';
import { View } from 'react-native';

import Typography from '../Typography';
import InputHorizontalContainer from '@/components/atoms/InputHorizontalContainer';

export type InputGroupProps = {
  id: string;
  label?: string;
  helperText?: string;
  error?: string;
  children?: React.ReactNode;
  center?: boolean;
};

const InputGroupFooter = ({ helperText, error }: { error?: string; helperText?: string }) => {
  if (!helperText && !error) {
    return <></>;
  }

  return (
    <View className="mt-1">
      {helperText && <Typography className="text-xs sm:hidden text-slate-400">{helperText}</Typography>}
      {error && <Typography className="text-sm text-red-500">{error}</Typography>}
    </View>
  );
};

const InputGroupLabel = ({ label }: { label: string; id: string }) => {
  return <Typography className="block text-base font-normal text-slate-700">{label}</Typography>;
};

const InputGroupComponent = ({ id, label, helperText, error, children, center }: InputGroupProps) => {
  const secondary = () => {
    return (
      <>
        {label ? <InputGroupLabel id={id} label={label} /> : <></>}
        {helperText && <Typography className="text-xs max-sm:hidden text-slate-500">{helperText}</Typography>}
      </>
    );
  };

  const footer = () => {
    return <InputGroupFooter helperText={helperText} error={error} />;
  };

  return <InputHorizontalContainer mainContent={children} secondaryContent={secondary()} footerContent={footer()} center={center} />;
};

InputGroupComponent.displayName = 'InputGroup';
InputGroupFooter.displayName = 'InputGroup.Footer';
InputGroupLabel.displayName = 'InputGroup.Label';

export default Object.assign(InputGroupComponent, {
  Footer: InputGroupFooter,
  Label: InputGroupLabel
});
