import { useEffect, useState } from 'react';
import Main from '../Layout/Main';
import { useAuth } from '../context/AuthContextProvider';
import { jwtDecode } from 'jwt-decode';

export default function Home(props) {
  const authContext = useAuth();
  const [expDate, setExpDate] = useState('');

  useEffect(()=> {
    const token = localStorage.getItem('Token');
    const tokData = token ? jwtDecode(token) : '';
    setExpDate(new Date(
        1000 * (tokData?.exp ?? '')
      ).toISOString()
    );
  }, []);

  const page = (
      <>
        <h2>Homepage</h2>
        {JSON.stringify(authContext)}
        {/* Show token expiration datetime, using useEffect */}
        <p id='atxt'>Exp: {expDate}</p>
      </>
  );

  return <Main content={page} />
}