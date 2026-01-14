import { Navigate } from 'react-router-dom';
import Main from '../../Layout/Main';
import LoginForm from '../../Forms/LoginForm';
import { useAuth } from '../../context/AuthContextProvider';

export default function Login() {
  const authContext = useAuth();

  const page = (
    (authContext?.loggedin)
    ?
      <Navigate to="/" />
    :
      <LoginForm />
  );

  return <Main content={page} />
}