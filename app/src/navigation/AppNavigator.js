import { useEffect, useState } from "react";
import LoadingScreen from "../screens/LoadingScreen";
import { getSession } from "../store/auth";
import AuthStack from "./AuthStack";
import MainTabs from "./MainTabs";

export default function AppNavigator() {
  const [booting, setBooting] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    (async () => {
      const u = await getSession();
      setUser(u);
      setBooting(false);
    })();
  }, []);

  if (booting) return <LoadingScreen />;

  return user ? <MainTabs onLogout={() => setUser(null)} /> : <AuthStack onLogin={(u)=>setUser(u)} />;
}
