import { Link } from '@react-navigation/native';
import React, { useContext } from 'react';
import { useForm } from 'react-hook-form';
import { Text, View, SafeAreaView, Image } from 'react-native';

import { ISignupPayload } from '@/api/register/interfaces';
import { ROUTES } from '@/lib/constants/routes';

import Button from '@/components/atoms/Button';
import Input from '@/components/atoms/Input';
import PasswordInput from '@/components/atoms/PasswordInput';
import Typography from '@/components/atoms/Typography';

import AuthContext from '@/stores/context/AuthContext';

// type PageProps = { navigation: { navigate: (route: string) => void } };

export default function Page() {
  const {
    control,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      password: ''
    }
  });
  const { signupMutation } = useContext(AuthContext);

  const onSubmit = (data: ISignupPayload) => {
    if (signupMutation) {
      signupMutation.mutate({
        name: data.name,
        email: data.email,
        password: data.password
      });
    }
    // navigate(ROUTES.Dashboard);
  };

  return (
    <SafeAreaView>
      <View className="bg-slate-50 h-full flex justify-center items-center">
        <Image className="w-12 h-12 rounded-full" width={4} height={4} source={require('../../assets/batari-logo.jpeg')} />
        <View className="w-80 p-8">
          <View className="w-full mb-4">
            <Typography className="font-bold text-lg">Create new account</Typography>
          </View>
          <Input
            id="name"
            label="Username"
            autoComplete="name"
            placeholder="batariclient"
            autoFocus={true}
            rules={{
              required: true
            }}
            control={control}
          />
          <Input
            id="email"
            label="email"
            autoComplete="email"
            placeholder="hallo@batari.com"
            rules={{
              required: true
            }}
            control={control}
          />
          <PasswordInput id="password" label="password" control={control} />
          <PasswordInput id="repeat-password" label="repeat password" placeholder="(Optional) repeat password" control={control} />
          {/* <Input
            id="phone"
            label="phone number"
            autoComplete="tel"
            placeholder="8572424994"
            rules={{
              required: false
            }}
            control={control}
          /> */}
          <Input
            id="installerCode"
            label="installer code"
            placeholder="242542420"
            rules={{
              required: false
            }}
            control={control}
          />
          {errors.email && <Text>This is required.</Text>}
          <View className="my-1">
            <Typography className="text-sm text-slate-400">
              I Agree to
              <Link to="/tos">
                <Typography className="text-green-300">&nbsp;TOS&nbsp;</Typography>
              </Link>
              and
              <Link to="/pp">
                <Typography className="text-green-300">&nbsp;Privacy Policy</Typography>
              </Link>
            </Typography>
          </View>
          <View className="mt-4">
            <Button label="Register" onPress={handleSubmit(onSubmit)} />
          </View>
          <View className="mt-4">
            <Link to={`/${ROUTES.SignIn}`}>
              <Typography className="text-sm text-slate-400">Login instead</Typography>
            </Link>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
