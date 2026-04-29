import { useEffect, useState } from 'react';

export function useAuth() {
  const [isAuthenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    setAuthenticated(Boolean(localStorage.getItem('token')));
  }, []);

  return { isAuthenticated };
}
