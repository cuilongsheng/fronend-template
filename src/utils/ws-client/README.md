
 #  WebSocket Client SDK 协议设计
 ## 一，连接前（HTTP）
  - 使用 token 调用 HTTP 接口获取 ticket（可选）
   
 ## 二，建立 WebSocket 连接（协议层，浏览器自动）
  - 生产环境必须使用 wss://
    Upgrade: websocket
    Connection: Upgrade
    Sec-WebSocket-Key: 一个随机的 Base64 编码字符串
    Sec-WebSocket-Version: 13：指定使用的 WebSocket 协议版本。
   
  -  服务端返回一个状态码为 101 Switching Protocols 的响应
    Upgrade: websocket
    Connection: Upgrade
    Sec-WebSocket-Accept: sha-1(req-base64字符串 + 固定字符串)
   
 ## 三, 连接建立后（业务协议）
  ### a. client → server
      { type: "hello", last_seq } last_seq = 客户端本地「已处理完成的最大连续 seq」
  
  ### b. server → client
      { type: "data", seq, payload, ts }
  
  ### c. client → server
      { type: "ack", seq }   // 累计 ACK，seq 表示客户端已连续、安全处理完成的最大序号
   
 ## 四, 心跳检测
      20～60s 双向 Ping/Pong，客户端只能业务 ping{ "type": "ping", "ts": 1700000000 }
      超时判定：客户端连续 2-3 次没收到响应，就判定连接已死，主动断开并准备重连。
   
 ## 五，自动断线重连
  ###   1,指数退避算法
        1s 2s 4s ... 30s重新链接，避免断开后重新链接时大规模请求导致服务端压力过大
        Math.min(30000, Math.pow(2, this.reconnectAttempts)   1000)
   
  ###   2,随机抖动（Jitter）
        在等待时间里加一个随机数，防止成千上万个客户端在同一秒钟并发请求。
   
  ###   3,状态同步
        重连后重新 hello(last_seq)，last_seq保证消息完整 
        若 last_seq < 服务端最早可用 seq，则返回 snapshot 避免无限补偿失败
  ###   4，ACK
        ACK发送消息的时候开始监听，是接收消息方给发送消息方发送的回复，告诉对方收到消息了
        
  