import { useState, useRef } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContextProvider';
import { useSpinner } from '../context/spinnerContext';
import sendReq from '../Utils/SendReq';
import Messages from '../Layout/Messages/Messages';


const srvUrl = import.meta.env.VITE_SERVER;

export default function SignUpForm() {
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const password2Ref = useRef<HTMLInputElement>(null);
  const authContext = useAuth();
  const [msg, setMsg] = useState<string>();
  const [err_msg, setErr_msg] = useState<string>();
  const [inputErr, setInputErr] = useState<Record<string, string>>({});
  const setSpin = useSpinner();

  // Validation
  function jsvalidation(dataO: Record<string, string>) {
    const err: Record<string, string> = {};
    for (let i in dataO) {
      if (dataO[i] === '') {
        err[i] = i+ " required";
      }
    }
    if (dataO.password !== password2Ref.current?.value) {
      err['password'] = "Passwords don't match!";
    }
    if (err && Object.keys(err).length !== 0) {
      setInputErr(err);
      return false;
    }
    return true;
  }
  
  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr_msg('');
    setInputErr({});
    const dataO = {
      name: nameRef.current?.value || '',
      email: emailRef.current?.value || '',
      password :passwordRef.current?.value || ''
    };
    if (! jsvalidation(dataO)) {
      return false;
    }
    const reqData = JSON.stringify(dataO);
    setSpin(true);
    await sendReq(srvUrl+ '/signup', 'post', reqData)
    .then((resp)=> {
      if (resp.error) {
        setMsg('');
        setErr_msg(resp.error);
        return false;
      }
      if (resp) {
        setMsg(JSON.stringify(resp));
        setErr_msg('');
        return false;
      }
    })
    .catch(() => {
      // No response
      setMsg('');
      setErr_msg('General Server Error');
    })
    .finally(() => {
      setSpin(false);
    });
    return false;
  };

  const formComp = (
    (authContext?.loggedin)
    ?
      <Navigate to="/" />
    :
      <div className="flex justify-center">
        <div className="">
          <p className="text-2xl font-bold">Register</p>
          <form onSubmit={handleSubmit}>
            <Messages msg={msg} err_msg={err_msg} />
            <div className="mb-3">
              <label>
                <div>Name</div>
                <input type="text" name='name'
                  ref={nameRef}
                  className="border rounded p-2 w-full mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                {inputErr.name &&
                  <div style={{color:"red"}}>{inputErr.name}</div>
                }
              </label>
            </div>

            <div className="mb-3">
              <label>
                <div>Email</div>
                <input type="text" name='email'
                  ref={emailRef}
                  className="border rounded p-2 w-full mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                {inputErr.email &&
                  <div style={{color:"red"}}>{inputErr.email}</div>
                }
              </label>
            </div>

            <div className="mb-3">
              <label>
                <div>Password</div>
                <input type="password" name='password'
                  ref={passwordRef}
                  className="border rounded p-2 w-full mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                {inputErr.password &&
                  <div style={{color:"red"}}>{inputErr.password}</div>
                }
              </label>
            </div>

            <div className="mb-3">
              <label>
                <div>Password Again</div>
                <input type="password" name='password2'
                  ref={password2Ref}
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
          <Link to="/auth/login" className="block mt-4 text-center text-blue-600 hover:text-blue-800 hover:underline transition-colors duration-200">
            Already registered?
          </Link>
        </div>
      </div>
  );

  return formComp;
}
