// import { useState, useCallback, useEffect } from 'react';

// let logoutTimer;

// export const useAuth = () => {
//     const [token, setToken] = useState(false);
//     const [tokenExpirationDate, setTokenExpirationDate] = useState();
//     const [userId, setUserId] = useState(false);
//     const [firstName, setFirstName] = useState(null);
//     const [lastName, setLastName] = useState(null);
//     const [title, setTitle] = useState(null);
//     const [srcLink, setSrcLink] = useState(null);

//     const login = useCallback((uid, firstName, lastName, email, title, srcLink, token, expirationDate) => {
//       setToken(token);
//       setUserId(uid);
//       setFirstName(firstName);
//       setLastName(lastName);
//       setTitle(title);
//       setSrcLink(srcLink);


//     const tokenExpirationDate =expirationDate || new Date(new Date().getTime() + 1000 * 60 * 60);
//     setTokenExpirationDate(tokenExpirationDate);
//     localStorage.setItem(
//       'userData',
//       JSON.stringify({
//         userId: uid,
//         first_name:firstName,
//         last_name:lastName,
//         email:email,
//         profile_pic:srcLink,
//         token: token,
//         expiration: tokenExpirationDate.toISOString()
//       })
//     );
//   }, []);

//   const logout = useCallback(() => {
//     setToken(null);
//     setTokenExpirationDate(null);
//     setUserId(null);
//     setFirstName(null);
//     setLastName(null);
//     setTitle(null);
//     setSrcLink(null);

//     localStorage.removeItem('userData');
//   }, []);

//   useEffect(() => {
//     console.log('Token going to logout', )
//     // if (token && tokenExpirationDate) {
//     //   const remainingTime = tokenExpirationDate.getTime() - new Date().getTime();
//     //   logoutTimer = setTimeout(logout, remainingTime);
//     // } else {
//     //   clearTimeout(logoutTimer);
//     // }
//   }, [token, logout, tokenExpirationDate]);

//   useEffect(() => {
//     const storedData = JSON.parse(localStorage.getItem('userData'));
//     if (
//       storedData &&
//       storedData.token &&
//       new Date(storedData.expiration) > new Date()
//     ) {
//       login(storedData.userId, storedData.first_name, storedData.last_name, storedData.email, storedData.title, storedData.profile_pic, storedData.token, new Date(storedData.expiration));
//     }
//   }, [login]);

//   return { token, login, logout, userId, firstName, lastName, title,  srcLink };
// };

import { useState, useCallback, useEffect } from 'react';

let logoutTimer: ReturnType<typeof setTimeout> | undefined;

// પ્યોર યુઝર ડેટા ટાઇપ
import { User } from '../context/auth-context'; 

interface StoredData {
  user: User;
  token: string;
  expiration: string;
}

export const useAuth = () => {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [tokenExpirationDate, setTokenExpirationDate] = useState<Date | null>(null);

  const login = useCallback(
    (userData: User, authToken: string, expirationDate?: Date) => {
      setToken(authToken);
      setUser(userData);

      // એક્સપિરેશન ડેટ ગણતરી (ડિફોલ્ટ 8 કલાક)
      const calculatedExpirationDate = expirationDate || new Date(new Date().getTime() + 1000 * 60 * 60 * 8);
      setTokenExpirationDate(calculatedExpirationDate);

      localStorage.setItem(
        'userData',
        JSON.stringify({
          user: userData,
          token: authToken,
          expiration: calculatedExpirationDate.toISOString(),
        })
      );
    },
    []
  );

  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
    setTokenExpirationDate(null);
    localStorage.removeItem('userData');
    if (logoutTimer) clearTimeout(logoutTimer);
  }, []);

  // 🔄 Auto-login logic
  useEffect(() => {
    const rawData = localStorage.getItem('userData');
    if (rawData) {
      const storedData: StoredData = JSON.parse(rawData);
      if (storedData && storedData.token && new Date(storedData.expiration) > new Date()) {
        login(
          storedData.user,
          storedData.token,
          new Date(storedData.expiration)
        );
      }
    }
  }, [login]);

  // ⏲️ Auto-logout logic
  useEffect(() => {
    if (token && tokenExpirationDate) {
      const remainingTime = tokenExpirationDate.getTime() - new Date().getTime();
      logoutTimer = setTimeout(logout, remainingTime);
    } else {
      clearTimeout(logoutTimer);
    }
  }, [token, logout, tokenExpirationDate]);

  return { token, login, logout, user };
};