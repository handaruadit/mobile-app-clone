import { Link } from '@react-navigation/native';
import React from 'react';
import { FieldValues, useForm } from 'react-hook-form';
import { Text, View, SafeAreaView, Image } from 'react-native';

import { ILoginBody } from '@/api/login';
import { ROUTES } from '@/lib/constants/routes';

import Button from '@/components/atoms/Button';
import Input from '@/components/atoms/Input';
import PasswordInput from '@/components/atoms/PasswordInput';
import Typography from '@/components/atoms/Typography';

import { useAuthContext } from '@/stores/context/AuthContext';

export default function Page() {
  const {
    control,
    handleSubmit,
    formState: { errors }
  } = useForm();
  const { loginMutation } = useAuthContext();

  const onSubmit = (payload: FieldValues) => {
    const data = payload as ILoginBody;
    if (loginMutation) {
      loginMutation.mutate(data);
    }
  };

  return (
    <SafeAreaView>
      <View className="bg-slate-50 h-full flex justify-center items-center">
        <Image className="w-24 h-24 rounded-full" width={4} height={4} source={require('../../assets/batari-logo.jpeg')} />
        <Typography className="p-1 mt-2">Powering your home with battery.</Typography>
        <View className="w-80 p-8">
          <Input id="email" label="email" autoComplete="email" placeholder="hallo@batari.com" autoFocus={true} control={control} rules={{ required: true }} />
          {errors.email && <Text>This is required.</Text>}
          <PasswordInput id="password" label="password" control={control} rules={{ required: true }} />
          <View className="mt-4">
            <Button label="Submit" onPress={handleSubmit(onSubmit)} disabled={loginMutation?.isPending} />
          </View>
          <View className="mt-4 flex flex-row justify-between">
            <Typography className="text-sm text-slate-400">Forgot password</Typography>
            <Link to={`/${ROUTES.SignUp}`}>
              <Typography className="text-sm text-slate-400">Create new account</Typography>
            </Link>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
