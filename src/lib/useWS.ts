"use client";
import { useEffect, useRef } from "react";
export function useWS(url: string, subscribePayload?: any, onMessage?: (msg:any)=>void){
  const ref = useRef<WebSocket|null>(null);
  useEffect(()=>{
    const ws = new WebSocket(url);
    ref.current = ws;
    ws.onopen = ()=> { if (subscribePayload) ws.send(JSON.stringify(subscribePayload)); };
    ws.onmessage = (e)=> { try { onMessage?.(JSON.parse(e.data)); } catch{} };
    return ()=> ws.close();
  }, [url, JSON.stringify(subscribePayload)]);
}
