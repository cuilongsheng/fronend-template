import { http } from "@/utils/request"
import { getAccessToken } from "@/utils/token";

export const getHistory = () => http.get('/chat/history');

export const getWsTicket = async () => {
  const token = getAccessToken();
  if(token) {
    const res = await http.post<{ticket: string}>(`/chat/ticket?token=${token}`)
    return res;
  }
  return null
}