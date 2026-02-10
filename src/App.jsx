import { useAuth } from "./hooks/useAuth";
import Spinner from "./components/ui/Spinner";
import AppRoutes from "./routes";

export default function App() {
  const { loading } = useAuth();

  if (loading) {
    return <Spinner fullScreen />;
  }

  return <AppRoutes />;
}
