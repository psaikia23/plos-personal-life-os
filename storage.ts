"use client";
export function loadState<T>(key:string,fallback:T):T{if(typeof window==="undefined")return fallback;try{const raw=localStorage.getItem(`plos:${key}`);return raw?JSON.parse(raw) as T:fallback}catch{return fallback}}
export function saveState<T>(key:string,value:T){if(typeof window!=="undefined")localStorage.setItem(`plos:${key}`,JSON.stringify(value))}
