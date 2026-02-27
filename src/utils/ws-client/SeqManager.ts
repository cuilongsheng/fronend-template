
import type { DataMessage, AckMessage } from "./types"


const STORAGE_KEY = "ws_last_seq"


export class SeqManager {
  private lastSeq = 0
  private buffer = new Map<number, DataMessage>()

  // ACK 控制
  private lastAckTime = 0
  private pendingAckCount = 0

  constructor(
    private sendAck: (ack: AckMessage) => void
  ) {
    // 🔑 初始化时读取
    const saved = localStorage.getItem(STORAGE_KEY)
    this.lastSeq = saved ? Number(saved) : 0
  }

  onData(msg: DataMessage) {
    // 1. 旧消息，直接丢
    if (msg.seq <= this.lastSeq) {
      return
    }

    // 2. 放入 buffer
    this.buffer.set(msg.seq, msg)

    // 3. 尝试推进
    this.tryAdvance()
  }

  private tryAdvance() {
    while (this.buffer.has(this.lastSeq + 1)) {
      const next = this.buffer.get(this.lastSeq + 1)!
      this.buffer.delete(this.lastSeq + 1)

      this.process(next)
      this.lastSeq++

      // 🔑 每次推进就持久化
      this.persist()
      this.pendingAckCount++
    }

    this.maybeSendAck()
  }

  private persist() {
    localStorage.setItem(STORAGE_KEY, String(this.lastSeq))
  }
  
  private process(msg: DataMessage) {
    // 这里先简单打印，后面可以交给业务
    console.log("process message", msg.seq, msg.payload)
  }

  private maybeSendAck() {
    const now = Date.now()

    const ACK_INTERVAL = 1000   // 1s
    const ACK_BATCH_SIZE = 20

    if (
      this.pendingAckCount >= ACK_BATCH_SIZE ||
      now - this.lastAckTime >= ACK_INTERVAL
    ) {
      this.sendAck({
        type: "ack",
        seq: this.lastSeq,
      })

      this.lastAckTime = now
      this.pendingAckCount = 0
    }
  }

  getLastSeq() {
    return this.lastSeq
  }
}
