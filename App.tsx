import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { store, persistor } from "./src/redux/store"
import { RootNavigator } from "./src/navigation/RootNavigator";
const queryClient = new QueryClient();
function App(): React.JSX.Element {


  return (


    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <QueryClientProvider client={queryClient}>

            <RootNavigator/>
        </QueryClientProvider>
      </PersistGate>


    </Provider>
  )
}
export default App