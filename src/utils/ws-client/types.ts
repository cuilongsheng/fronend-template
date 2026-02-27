export type DataMessage = {
  type: 'data',
  seq: number;
  payload: any;
}

export type AckMessage = {
  type: 'ack';
  seq: number;
}

export type HelloMessage = {
  type: 'hello';
  last_seq: number;
}

export type PingMessage = {
  type: 'ping';
  ts: number;
}

export type ServerMessage = DataMessage;