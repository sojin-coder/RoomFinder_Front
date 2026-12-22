import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Home from './Home';

export default function Root() {
  const nav = useNavigate();

  useEffect(() => {
    if (localStorage.getItem('welcome_seen') !== '1') {
      nav('/welcome', { replace: true });
    }
  }, [nav]);

  return <Home />;
}