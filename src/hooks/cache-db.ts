// // cache-db.js
// import { openDB } from 'idb';

// const DB_NAME = 'HttpCacheDB';
// const STORE_NAME = 'responses';

// export async function getDB() {
//   return openDB(DB_NAME, 1, {
//     upgrade(db) {
//       if (!db.objectStoreNames.contains(STORE_NAME)) {
//         db.createObjectStore(STORE_NAME);
//       }
//     }
//   });
// }

// export async function getCachedResponse(key) {
//   const db = await getDB();
//   return db.get(STORE_NAME, key);
// }

// export async function setCachedResponse(key, value) {
//   const db = await getDB();
//   return db.put(STORE_NAME, value, key);
// }

import { openDB, IDBPDatabase } from 'idb';

const DB_NAME: string = 'HttpCacheDB';
const STORE_NAME: string = 'responses';

// Database Schema ની વ્યાખ્યા
interface CacheSchema {
  responses: {
    key: string;
    value: any; // તમે જે પ્રકારનો ડેટા સ્ટોર કરવા માંગતા હોવ તે (e.g., JSON object)
  };
}

export async function getDB(): Promise<IDBPDatabase<CacheSchema>> {
  return openDB<CacheSchema>(DB_NAME, 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    },
  });
}

/**
 * કેશમાંથી ડેટા મેળવવા માટે
 * @param key - યુનિક આઈડી અથવા URL
 */
export async function getCachedResponse(key: string): Promise<any> {
  const db = await getDB();
  return db.get(STORE_NAME, key);
}

/**
 * ડેટાને કેશમાં સેવ કરવા માટે
 * @param key - યુનિક આઈડી અથવા URL
 * @param value - સ્ટોર કરવા માટેનો ડેટા
 */
export async function setCachedResponse(key: string, value: any): Promise<string> {
  const db = await getDB();
  return db.put(STORE_NAME, value, key);
}