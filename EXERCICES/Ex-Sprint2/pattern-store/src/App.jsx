import { AuthProvider } from "./contexts/AuthContext";
import { NotificationProvider } from "./contexts/NotificationContext";
import { LocaleProvider } from "./contexts/LocaleContext";

import LoginButton from "./components/LoginButton";
import NotificationDisplay from "./components/NotificationDisplay";
import TriggerButton from "./components/TriggerButton";
import Greeter from "./components/Greeter";
import LanguageSwitcher from "./components/LanguageSwitcher";

function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <LocaleProvider>
          <NotificationDisplay />

          <h2>Exercice 1</h2>
          <LoginButton />
          <hr />

          <h2>Exercice 2</h2>
          <TriggerButton />
          <hr />

          <h2>Exercice 3</h2>
          <Greeter />
          <LanguageSwitcher />
        </LocaleProvider>
      </NotificationProvider>
    </AuthProvider>
  );
}

export default App;