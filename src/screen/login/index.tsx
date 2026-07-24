import React, {useState} from 'react';
import {
  SafeAreaView,
  Text,
  View,
  Alert,
} from 'react-native';
import {useMutation} from '@tanstack/react-query';

import styles from './style';

import {CustomInput} from '../../components/custom-input';
import {CustomButton} from '../../components/custom-button';

import {loginUser} from '../../services/authService';
import {useAppDispatch} from '../../redux/hooks';
import {loginSuccess} from '../../redux/slices/authSlice';

const Login = () => {
  const dispatch = useAppDispatch();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const loginMutation = useMutation({
    mutationFn: loginUser,

    onSuccess: response => {
      dispatch(loginSuccess(response));

      console.log('Login Successful');
    },

    onError: error => {
      console.log('Login Failed:', error);

      Alert.alert(
        'Login Failed',
        'Invalid username or password.',
      );
    },
  });

  const handleLogin = () => {
    if (!username.trim() || !password.trim()) {
      Alert.alert(
        'Validation',
        'Please enter username and password.',
      );
      return;
    }

    loginMutation.mutate({
      username,
      password,
    });
  };

  const togglePasswordVisibility = () => {
    setShowPassword(previous => !previous);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>
        Welcome Back
      </Text>

      <Text style={styles.subtitle}>
        Sign in to continue
      </Text>

      <CustomInput
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
      />

      <CustomInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry={!showPassword}
        rightIcon={
          <Text>
            {showPassword ? '🙈' : '👁️'}
          </Text>
        }
        rightIconOnPress={togglePasswordVisibility}
      />

      <View style={styles.buttonContainer}>
        <CustomButton
          lable="Login"
          onPress={handleLogin}
          loading={loginMutation.isPending}
          disabled={loginMutation.isPending}
        />
      </View>
    </SafeAreaView>
  );
};

export default Login;