import { Reconnector } from "./Reconnector";
import { SeqManager } from "./SeqManager";
import type { HelloMessage, ServerMessage } from "./types";

export default class WSClient {
  private ws?: WebSocket | null = null;
  private reconnector = new Reconnector();
  private seqManager: SeqManager;

  constructor(private url: string) {
    this.seqManager = new SeqManager(this.sendAck.bind(this))
  } 

  connect() {
    if (this.ws) {
      this.ws.close();
    }
    this.ws = new WebSocket(this.url);

    this.ws.onopen = () => {
      console.log("ws connected");
      this.reconnector.reset();

      const hello: HelloMessage = {
        type: 'hello',
        last_seq: this.seqManager.getLastSeq(),
      }
      this.send(hello)
    }

    this.ws.onmessage = (e) => {
      const msg: ServerMessage = JSON.parse(e.data);

      if(msg.type === 'data') {
        this.seqManager.onData(msg);
      }
    }

    this.ws.onclose = () => {
      console.log('ws closed');
      this.reconnect()
    }
  }

  private reconnect() {
    const delay = this.reconnector.nextDelay();
    console.log(`reconnect in ${delay}ms`);

    setTimeout(() => {this.connect();}, delay)
  }

  private sendAck(ack: any) {
    this.send(ack)
  }
  private send(data: any) {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(data))
    }
  }
}