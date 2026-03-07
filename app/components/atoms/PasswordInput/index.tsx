import { Feather } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Control, Controller, ControllerProps, RegisterOptions } from 'react-hook-form';
import { TextInput, View } from 'react-native';

import { mainColor } from '@/lib/styles/Main.styles';

import Button from '../Button';
import Typography from '../Typography';
import InputGroup from '@/components/atoms/InputGroup';
import InputGroupHorizontal from '@/components/atoms/InputGroupHorizontal';

export type PasswordInputProps = {
  /** Input label */
  label: string;
  /**
   * id to be initialized with React Hook Form,
   * must be the same with the pre-defined types.
   */
  id: string;
  rightLabelComponent?: React.ReactNode;
  /** Input placeholder */
  placeholder?: string;
  /** Small text below input, useful for additional information */
  helperText?: string;
  /** Disables the input and shows defaultValue (can be set from React Hook Form) */
  readOnly?: boolean;
  /** Manual validation using RHF, it is encouraged to use yup resolver instead */
  validation?: RegisterOptions;
  horizontal?: boolean;
  control: Control<any>;
};

const PasswordInput = ({
  label,
  rightLabelComponent,
  helperText,
  id,
  readOnly = false,
  horizontal,
  placeholder,
  control,
  ...props
}: PasswordInputProps & (React.ComponentPropsWithoutRef<'input'> | ControllerProps)) => {
  const [showPassword, setShowPassword] = useState(false);
  const togglePassword = () => setShowPassword((prev) => !prev);

  const Group = horizontal ? InputGroupHorizontal : InputGroup;

  return (
    <Group id={id} label={label} helperText={helperText} rightLabelComponent={rightLabelComponent} center>
      {/* <TextInput
        data-testid={`input-${id}`}
        {...register(id, validation)}
        {...rest}
        autoComplete="password"
        type={showPassword ? 'text' : 'password'}
        name={id}
        id={id}
        readOnly={readOnly}
        className={`${formError && 'error'}`}
        placeholder={placeholder}
        aria-describedby={id}
      /> */}
      <Controller
        {...props}
        name={id}
        control={control}
        rules={{
          maxLength: 150,
          required: true
        }}
        // defaultValue={defaultValue}
        disabled={readOnly}
        render={({ field: { onChange, onBlur, value }, fieldState: { invalid, error } }) => (
          <>
            <TextInput
              placeholder={placeholder || 'password'}
              onBlur={onBlur}
              onChangeText={onChange}
              autoComplete="password"
              value={value}
              secureTextEntry={!showPassword}
              className={`text-zinc-800 bg-slate-200 mb-2 px-4 py-2 rounded-lg ${error ? 'border border-red-300' : ''}`}
            />
            {invalid && error ? <Typography className="text-red-400">{error.message || error.type}</Typography> : ''}
          </>
        )}
      />

      <View className="absolute inset-y-0 right-[-10px] top-[2px] flex items-center rounded-lg focus:outline-none ">
        <Button
          aria-hidden
          padding="md"
          color="transparent"
          onPress={togglePassword}
          icon={showPassword ? <Feather name="eye-off" size={24} color={mainColor.darkGrey} /> : <Feather name="eye" size={24} color={mainColor.darkGrey} />}
        />
      </View>
    </Group>
  );
};

export default PasswordInput;
