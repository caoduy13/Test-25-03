import { QueryProvider } from "./QueryProvider";
import { AppRouterProvider } from "./RouterProvider";

function App() {
  return (
    <QueryProvider>
      <AppRouterProvider />
    </QueryProvider>
  );
}

export default App;