import { useMemoizedFn } from 'ahooks'
import { memo, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'

type VirtualListProps<T> = {
  data: T[]
  containerHeight: number
  itemHeight: number
  overscan?: number
  renderItem: (item: T, index: number) => ReactNode
}

type RowProps = {
  height: number
  children: React.ReactNode
}

const Row = memo(function Row({ height, children }: RowProps) {
  return (
    <div
      style={{
        height,
        overflow: 'hidden',
        // contentVisibility: 'auto'
      }}
    >
      {children}
    </div>
  )
})

function VirtualList<T>(props: VirtualListProps<T>) {
  const { data, itemHeight, containerHeight, overscan = 5, renderItem } = props
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [scrollTop, setScrollTop] = useState(0)

  /**
   * 滚动事件
   * 自动batch，不需要节流
   */
  const onScroll = useMemoizedFn(() => {
    const el = containerRef.current
    if (!el) return
    setScrollTop(el.scrollTop)
  })

  /**
   * 可见区域显示的item总数，值是稳定的
   */
  const visibleCount = Math.ceil(containerHeight / itemHeight)

  // console.log('visibleCount', visibleCount)

  /**
   * 计算起止索引，纯计算
   */
  const startIndex = Math.max(0, Math.floor(scrollTop / itemHeight) - overscan)
  const endIndex = Math.min(data.length, startIndex + visibleCount + overscan * 2)
  // console.log('startIndex', startIndex, 'endIndex', endIndex)

  /**
   * 偏移量 用transform, 避免触发布局
   */
  const offsetY = startIndex * itemHeight
  useEffect(() => {
    console.log('offsetY', offsetY)
    
  }, [offsetY])

  /**
   * 截取可见数据
   */
  const visibleItems = useMemo(() => data.slice(startIndex, endIndex), [data, startIndex, endIndex])

  return (
    <div
      ref={containerRef}
      onScroll={onScroll}
      style={{
        margin: '300px auto',
        height: containerHeight,
        overflow: 'auto',
        position: 'relative',
        willChange: 'transform',
        
      }}
    >
      {/* 占位层：撑起滚动条 */}
      <div
        style={{
          height: data.length * itemHeight,
          position: 'relative',
        }}
      >
        {/* 内容层：真正渲染的 DOM */}
        <div
          style={{
            transform: `translateY(${offsetY}px)`,
          }}
        >
          {visibleItems.map((item, i) => {
            const index = startIndex + i
            return (
              <Row
                key={index}
                height={itemHeight}
              >
                {renderItem(item, index)}
              </Row>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default VirtualList
