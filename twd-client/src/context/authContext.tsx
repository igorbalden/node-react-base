import { useReducer } from "react";
import { AuthContext } from './AuthContextProvider';
import type { AuthObjType, ActionType } from './AuthContextProvider';

function getAuthObj() {
  let stored: AuthObjType = {
    user: {
      userId: null,
      userEmail: null
    },
    token: null,
    loggedin: false
  }
  ;
  const luser = JSON.parse(localStorage.getItem('AuthUser') as string);
  if (luser) {
    stored = {
      user: {
        userId: luser.user.userId,
        userEmail: luser.user.userEmail
      },
      token: localStorage.getItem('Token'),
      loggedin: !!luser?.user?.userId,
    };
  }
  return stored;
}

export const AuthState = (props: { children: React.ReactNode })=> {
  const [authObj, dispatch] = useReducer(reducer, getAuthObj());

  function reducer(authObj: AuthObjType, action: ActionType) {
    let loggedin = false;
    const token = action?.payload?.token;
    const user = {
      userId: action?.payload?.user.userId,
      userEmail: action?.payload?.user.userEmail
    };
    switch (action.type) {
      case 'cleanUser':
        localStorage.removeItem('Token');
        localStorage.removeItem('AuthUser');
        return {...authObj, 
          user: {userId: null, userEmail: null}, 
          token: null,
          loggedin: false,
        };

      case 'setUser':
        localStorage.setItem('AuthUser', JSON.stringify({user: user}));
        localStorage.setItem('Token', token as string);
        loggedin = !!user?.userId;
        return {...authObj, user: user, token: token, loggedin: loggedin};

      case 'getAuth':
        authObj = getAuthObj();
        loggedin = !!user?.userId;
        return authObj;

      default:
        return authObj;
    }
  }

  return (
    <AuthContext.Provider value={{ ...authObj, dispatch }}>
      {props.children}
    </AuthContext.Provider>
  );
};

