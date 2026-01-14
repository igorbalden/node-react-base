import { useCallback, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContextProvider';
import { useSpinner } from '../context/spinnerContext';
import Messages from '../Layout/Messages/Messages';
import { jwtDecode, type JwtPayload } from 'jwt-decode';
import Google from "../img/google.png";
import sendReq from '../Utils/SendReq';


interface ExtJwtPayload extends JwtPayload { 
  id?: string; 
  email?: string; 
}

const srvUrl = import.meta.env.VITE_SERVER;
const loginUrl = srvUrl + '/login';
const google = ()=> {
  window.open(srvUrl + '/auth/google', "_self");
};

export default function LoginForm() {
  const [email, setEmail] = useState("u1@host.lo");
  const [password, setPassword] = useState("123456");
  const [msg, setMsg] = useState('');
  const [err_msg, setErr_msg] = useState('');
  const authContext = useAuth();
  const setSpin = useSpinner();
  const [searchParams] = useSearchParams('');

  const makeAuth = useCallback((ltoken: string)=> {
    const tokenData = jwtDecode<ExtJwtPayload>(ltoken);
    return authContext?.dispatch({
      type: "setUser", payload: {
        user: {
          userId: tokenData.id,
          userEmail: tokenData.email,
        },
        token: ltoken
      }
    })
  }, [authContext]);

  useEffect(()=> {
    const ltoken = searchParams.get(('token'));
    if (ltoken) {
      makeAuth(ltoken);
    }
  }, [makeAuth, searchParams]);
  
  const handleSubmit = async e => {
    setSpin(true);
    e.preventDefault();
    const loginData = JSON.stringify({ email, password });
    await sendReq(loginUrl, 'post', loginData)
    .then(resp => {
      // Error 4xx, 5xx
      if (resp.error) {
        setMsg('');
        setErr_msg(resp.error);
        return false;
      }
      if (resp) {
        const ltoken = resp.token;
        makeAuth(ltoken);
      }
    })
    .catch(() => {
      setMsg('');
      setErr_msg('General Server Error');
    })
    .finally(() => {
      setSpin(false);
    });
    return false;
  };

  const formComp = (
    <div className="flex justify-center">
      <div className="">
        <p className="text-2xl font-bold">Please Log In</p>
        <form onSubmit={handleSubmit}>
          <Messages msg={msg} err_msg={err_msg} />
          <div className="px-5 py-2.5 bg-gray-700 text-yellow-400 font-normal text-xl 
         rounded-lg cursor-pointer
         transition-all duration-200
         hover:bg-gray-800 hover:shadow-md" onClick={google}>
            <img src={Google} alt="" className="icon inline pr-5" />
              Google
          </div>
          <div className="mb-3">
            <label>
              <div>Email</div>
              <input type="text"
                value={email} onChange={e => setEmail(e.target.value)}
                className="border rounded p-2 w-full mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </label>
          </div>
          <div className="mb-3">
            <label>
              <div>Password</div>
              <input type="password"
                value={password} onChange={e => setPassword(e.target.value)}
                className="border rounded p-2 w-full mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </label>
          </div>
          <div className="mb-3">
            <button id='subut' type="submit"
              className="px-5 py-2.5 bg-cyan-700 text-white font-normal text-xl
              rounded-lg cursor-pointer
              transition-all duration-200
              hover:bg-cyan-900 hover:shadow-md w-full">
              Submit
            </button>
          </div>
        </form>
        <Link to="/auth/signup" className="block mt-4 text-center text-blue-600 hover:text-blue-800 hover:underline transition-colors duration-200">
          Don't have an account?
        </Link>
      </div>
    </div>
  );

  return formComp;
}
