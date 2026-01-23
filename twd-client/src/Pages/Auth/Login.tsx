import { Navigate, useLocation } from 'react-router-dom';
import Main from '../../Layout/Main';
import LoginForm from '../../Forms/LoginForm';
import { useAuth } from '../../context/AuthContextProvider';
import { useSpinner } from '../../context/spinnerContext';
import { useEffect, useState } from 'react';
import Messages from '../../Layout/Messages/Messages';

export default function Login() {
  const authContext = useAuth();
  const location = useLocation();
  const setSpin = useSpinner();
  const [msg, setMsg] = useState('');
  const [err_msg, setErr_msg] = useState('');
  
  // Handle logout when accessed via /logout route
  useEffect(() => {
    if (location.pathname === '/logout' && authContext?.loggedin) {
      const performLogout = async () => {
        setSpin(true);
        // Logout client side only,
        // or revoke server side token, too.
        const oauth2Revoke = 
          import.meta.env.VITE_OAUTH2_REVOKE;
        if (oauth2Revoke === 'false') {
          authContext?.dispatch({ type: "cleanUser" });
          setMsg('User logged out.');
          setErr_msg('');
          setSpin(false);
          return false;
        }
        // Revoke server side token
        const srvUrl = import.meta.env.VITE_SERVER;
        await fetch(srvUrl+ '/logout', {
          method: 'GET',
          headers: {
            'Content-type': 'application/json',
            'Authorization': 'Bearer ' + authContext?.token
          }
        })
        .then((res)=>{
          return res.json();
        })
        .then(resp => {
          // Error 4xx, 5xx
          if (resp.error) {
            setMsg('');
            setErr_msg(resp.error);
            return false;
          }
          if (resp) {
            setMsg(resp.message);
            setErr_msg('');
          }
        })
        .catch(() => {
          setMsg('');
          setErr_msg('General Server Error');
        })
        .finally(() => {
          setSpin(false);
          authContext?.dispatch({ type: "cleanUser" });
        });
      };

      performLogout();
    }
  }, [location.pathname, authContext, setSpin]);

  // If user is loggedin and didn't click logout, show the homepage
  // If user is not loggedin, show login form,
  // and logout messages if clicked logout
  const page = (
    (authContext?.loggedin && location.pathname !== '/logout')
    ?
      <Navigate to="/" />
    :
      <>
        <Messages msg={msg} err_msg={err_msg} />
        <LoginForm />
      </>
  );

  return <Main content={page} />
}
