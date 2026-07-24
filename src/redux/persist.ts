import AsyncStorage from '@react-native-async-storage/async-storage'
//presist reducers updates asynstorage and persist store get the data when the app is opened


const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  //only authentication will be saved everything else will be cleared as the app closes
  whitelist: ['auth'],
}

export default persistConfig