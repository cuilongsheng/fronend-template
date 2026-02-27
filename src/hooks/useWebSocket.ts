import { useEffect, useOptimistic, useRef, useState } from 'react';
import type { DataMessage } from '../utils/ws-client/types';
import WSClient from '@/utils/ws-client/WSClient'
import { http } from '@/utils/request';
import { getWsTicket } from '@/api/services/chatbot';
// const url = 'wss://localhost:3001'

export function useWebSocket(url: string) {
  const [messages, setMessages] = useState<any[]>([]);
  const [status, setStatus] = useState<'connecting' | 'open' | 'closed'>('closed');
  const clientRef = useRef<WSClient | null>(null);

  // React 19 乐观更新：让 UI 显得飞快
  const [optimisticMessages, addOptimisticMessage] = useOptimistic(
    messages,
    (state, newMessage: any) => [...state, { ...newMessage, sending: true }]
  );

  useEffect(() => {
    url && start();
  }, []);

  const start = async () => {
    try {
      const res = await getWsTicket();
      console.log('start', res)
      const client = new WSClient(`ws://localhost:3001/?ticket=${encodeURIComponent(res?.ticket||'')}`);
      client.connect()
    return res
    }catch(e) {
      console.log('e', e)
      return e;
    }
  }

  const sendMessage = (content: string) => {
    const msg = { type: 'CHAT', content, timestamp: Date.now() };
    // 1. 乐观更新 UI
    addOptimisticMessage(msg);
    // 2. 真实发送（底层会自动处理 ACK 队列）
    // clientRef.current?.send(msg);
  };

  return { 
    messages: optimisticMessages, // 使用乐观数据
    status, 
    sendMessage 
  };
}