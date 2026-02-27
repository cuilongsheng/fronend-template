┌───────────── React Component ─────────────┐
│                                           │
│   useQuery / useMutation (React Query)    │
│                │                          │
│                ▼                          │
│        queryFn / mutationFn               │
│                │                          │
│                ▼                          │
│        request(url, options)              │
│                │                          │
│   ┌──────── runBeforeRequest ─────────┐  │
│   │   + token 注入                     │  │
│   │   + baseURL / headers              │  │
│   └────────────────────────────────────┘  │
│                │                          │
│                ▼                          │
│              fetch                        │
│                │                          │
│   ┌──────── runAfterResponse ──────────┐ │
│   │   + 401 处理                        │ │
│   │   + refresh token（并发锁）         │ │
│   └────────────────────────────────────┘ │
│                │                          │
│                ▼                          │
│          response.json()                  │
│                │                          │
│                ▼                          │
│           React Query cache               │
│                                           │
└───────────────────────────────────────────┘
