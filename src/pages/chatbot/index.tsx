import { useWebSocket } from "@/hooks/useWebSocket";
import { useEffect } from "react";

const url = 'ws://localhost:3001'
function Chatbot() {
  const {messages} = useWebSocket(url);
  return ( <div>chatbot</div> );
}

export default Chatbot;