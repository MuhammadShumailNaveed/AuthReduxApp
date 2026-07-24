import React, {useState} from 'react';
import {SafeAreaViewBase, Text, View} from 'react-native';

import styles from './style';

import { CustomInput } from '../../components/custom-input';
import { CustomButton } from '../../components/custom-button';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

 const handleLogin = () => {
  setLoading(true);

  setTimeout(() => {
    console.log('Login Successful');

    setLoading(false);
  }, 2000);
};
  const togglePasswordVisibility = () => {
  setShowPassword(previous => !previous);
};

  return (
    <SafeAreaViewBase style={styles.container}>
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
          
        />
      </View>
    </SafeAreaViewBase>
  );
};

export default Login;