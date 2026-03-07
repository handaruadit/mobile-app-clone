import React from 'react';
import { Controller, RegisterOptions, Control } from 'react-hook-form';
import { TextInput, TextInputProps } from 'react-native';

import InputGroup from '../InputGroup';
import InputGroupHorizontal from '../InputGroupHorizontal';
import Typography from '../Typography';

export type InputProps = {
  /** Input label */
  label: string;
  /**
   * id to be initialized with React Hook Form,
   * must be the same with the pre-defined types.
   */
  id: string;
  rightLabelComponent?: React.ReactNode;
  /** Small text below input, useful for additional information */
  helperText?: string;
  /**
   * Input type
   * @example text, email, password
   */
  type?: React.HTMLInputTypeAttribute;
  /** Disables the input and shows defaultValue (can be set from React Hook Form) */
  readOnly?: boolean;
  /** Manual validation using RHF, it is encouraged to use yup resolver instead */
  rules?: RegisterOptions;
  horizontal?: boolean;
  autoComplete?: string;
  defaultValues?: any;
  control: Control<any>;
} & React.ComponentPropsWithoutRef<'input'> &
  TextInputProps;

export default function Input({
  id,
  label,
  placeholder = '',
  rightLabelComponent,
  helperText,
  readOnly = false,
  rules,
  horizontal,
  autoComplete,
  autoFocus,
  control,
  autoCapitalize,
  ...props
}: InputProps) {
  const Group = horizontal ? InputGroupHorizontal : InputGroup;

  return (
    <Group id={id} label={label} helperText={helperText} rightLabelComponent={rightLabelComponent} center>
      <Controller
        name={id}
        control={control}
        rules={rules}
        disabled={readOnly}
        render={({ field: { onChange, onBlur, value }, fieldState: { invalid, error } }) => (
          <>
            <TextInput
              placeholder={placeholder}
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              autoComplete={autoComplete}
              autoFocus={autoFocus}
              autoCapitalize={autoCapitalize || 'none'}
              className={`text-zinc-800 bg-slate-200 mb-2 px-4 py-2 rounded-lg ${error ? 'border border-red-300' : ''}`}
              {...props}
            />
            {invalid && error ? <Typography className="text-red-400">{error.message}</Typography> : ''}
          </>
        )}
      />
    </Group>
  );
}
