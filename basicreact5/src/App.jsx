import "./App.css";
import UserContextProvider from "./context/UserContextProvider";
import Profile from "./component/Profile";
import Login from "./component/Login";

function App() {
  return (
    <UserContextProvider>
      <h1>Create Context API</h1>
      <Login />
      <Profile />
    </UserContextProvider>
  );
}

export default App;