import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContextProvider';
import Main from '../../Layout/Main';
import LoginForm from '../../Forms/LoginForm';


export default function Dashboard() {
  const authContext = useAuth();
  const [greet, setGreet] = useState('');
  const srvUrl = import.meta.env.VITE_SERVER;

  const srvRes = useCallback(async ()=> {
    const resp = await fetch(srvUrl + '/dashboard', {
      mode: 'cors',
      headers: {
        'Content-type': 'application/json',
        'Authorization': 'Bearer ' + authContext?.token
      }
    });
    return resp.json();
  }, [authContext?.token, srvUrl]);

  useEffect(()=> {
    const getGreet = async () => {
      const grt  = await srvRes();
      setGreet(grt.msg)
    }
    getGreet();
  }, [srvRes]);

  const page = (
    (authContext?.loggedin)
    ?
      <>
        <h2>Dashboard</h2>
        User: {authContext?.user?.userEmail}
        <p>Greet: {greet}</p>
      </>
    :
      <LoginForm />
  );

  return <Main content={page} />
}