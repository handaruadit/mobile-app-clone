import React from 'react';
import { RegisterOptions, useController } from 'react-hook-form';
import { TextInput, TextInputProps } from 'react-native';

export type InputProps = {
  /** Input label */
  /**
   * id to be initialized with React Hook Form,
   * must be the same with the pre-defined types.
   */
  name: string;
  placeholder?: string;
  /** Small text below input, useful for additional information */
  validation?: RegisterOptions;
} & React.ComponentPropsWithoutRef<'input'>;

const RawInput = ({ name, validation = {}, defaultValue, ...props }: InputProps & TextInputProps) => {
  // const formContext = useFormContext();

  const { field } = useController({ name: name, rules: validation, defaultValue });

  return (
    <TextInput
      onBlur={field.onBlur}
      onChangeText={field.onChange}
      value={field.value}
      className="text-zinc-500 bg-slate-200 mb-2 px-4 py-2 rounded-lg"
      {...props}
    />
  );
};

export default RawInput;
