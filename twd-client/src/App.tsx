import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Dashboard from './Pages/Protected/Dashboard';
import Home from './Pages/Home';
import Preferences from './Pages/Preferences';
import Login from './Pages/Auth/Login';
import SignUp from './Pages/Auth/SignUp';

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/auth/google" element={<Home />} />
          <Route path="/auth/login" element={<Login />} />
          <Route path="/auth/signup" element={<SignUp />} />
          <Route path="/logout" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/preferences" element={<Preferences />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
