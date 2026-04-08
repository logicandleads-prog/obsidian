// import { useState, useCallback, useRef, useEffect } from 'react';
// import { getCachedResponse, setCachedResponse } from './cache-db';

// const CACHE_DURATION = 12 * 60 * 60 * 1000; // 12 hours

// export const useHttpClient = () => {
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState();

//   const activeHttpRequests = useRef([]);

//   const sendRequest = useCallback(
//     async (url, method = 'GET', body = null, headers = {}, skipCache = false) => {
//       const cacheKey = `httpCache_${url}`;

//       if (method === 'GET' && !skipCache) {
//         console.log('got data from cache:', url);
//         const cached = await getCachedResponse(cacheKey);
//         if (cached) {
//           const { timestamp, data } = cached;
//           const now = Date.now();

//           if (now - timestamp < CACHE_DURATION) {
//             // ✅ Serve cached data
//             return data;
//           }
//         }
//       }

//       setIsLoading(true);
//       const httpAbortCtrl = new AbortController();
//       const timeoutId = setTimeout(() => httpAbortCtrl.abort(), 60000);

//       activeHttpRequests.current.push(httpAbortCtrl);

//       try {
//         const response = await fetch(url, {
//           method,
//           body,
//           headers,
//           signal: httpAbortCtrl.signal
//         });

//         clearTimeout(timeoutId);
//         const responseData = await response.json();

//         activeHttpRequests.current = activeHttpRequests.current.filter(
//           reqCtrl => reqCtrl !== httpAbortCtrl
//         );

//         if (!response.ok) {
//           throw new Error(responseData.message);
//         }

//         // ✅ Save response to IndexedDB
//         if (method === 'GET' && !skipCache) {
//           await setCachedResponse(cacheKey, {
//             timestamp: Date.now(),
//             data: responseData
//           });
//         }

//         setIsLoading(false);
//         return responseData;
//       } catch (err) {
//         clearTimeout(timeoutId);
//         setError(err.message || 'Something went wrong!');
//         setIsLoading(false);
//         throw err;
//       }
//     },
//     []
//   );

//   const clearError = () => {
//     setError(null);
//   };

//   useEffect(() => {
//     return () => {
//       activeHttpRequests.current.forEach(abortCtrl => abortCtrl.abort());
//     };
//   }, []);

//   return { isLoading, error, sendRequest, clearError };
// };
import { useState, useCallback, useRef, useEffect } from 'react';
import { getCachedResponse, setCachedResponse } from './cache-db';

const CACHE_DURATION: number = 12 * 60 * 60 * 1000;

interface CachedData<T> {
  timestamp: number;
  data: T;
}

export const useHttpClient = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const activeHttpRequests = useRef<AbortController[]>([]);

  const sendRequest = useCallback(
    async <T>(
      url: string,
      method: string = 'GET',
      body: BodyInit | null = null,
      headers: HeadersInit = {},
      skipCache: boolean = false
    ): Promise<T> => {
      const cacheKey: string = `httpCache_${url}`;

      // 1. Check Cache
      if (method === 'GET' && !skipCache) {
        const cached = (await getCachedResponse(cacheKey)) as CachedData<T> | undefined;
        if (cached && (Date.now() - cached.timestamp < CACHE_DURATION)) {
          console.log('Serving from cache:', url);
          return cached.data;
        }
      }

      setIsLoading(true);
      setError(null); 

      const httpAbortCtrl = new AbortController();
      activeHttpRequests.current.push(httpAbortCtrl);

      const timeoutId = setTimeout(() => httpAbortCtrl.abort(), 60000);

      try {
        const response = await fetch(url, {
          method,
          body,
          headers,
          signal: httpAbortCtrl.signal,
        });

        clearTimeout(timeoutId);

        const responseData: T = await response.json().catch(() => ({}));

        activeHttpRequests.current = activeHttpRequests.current.filter(
          (reqCtrl) => reqCtrl !== httpAbortCtrl
        );

        if (!response.ok) {
          throw new Error((responseData as any).message || 'Request failed!');
        }

        // Cache successful GET requests
        if (method === 'GET' && !skipCache) {
          await setCachedResponse(cacheKey, {
            timestamp: Date.now(),
            data: responseData,
          });
        }

        return responseData;
      } catch (err: any) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Something went wrong!');
        }
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  const clearError = useCallback(() => setError(null), []);

  useEffect(() => {
    return () => {
      // eslint-disable-next-line react-hooks/exhaustive-deps
      activeHttpRequests.current.forEach((abortCtrl) => abortCtrl.abort());
    };
  }, []);

  return { isLoading, error, sendRequest, clearError };
};