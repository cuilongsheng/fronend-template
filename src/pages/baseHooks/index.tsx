import { useMount, useUnmount } from "ahooks";
import { Button, Input, type InputRef } from "antd";
import { useEffect, useRef, useState, type ReactNode, } from "react";
import Demo, { type RefHandle } from "./demo";

/**
 * 1,不要在渲染期间写入ref：myRef.current = 123;
 * 2,不要在渲染期间读取ref：<div>{ref.current}</div>
 * 3，可以在Effect或者事件处理程序中读写ref
 */

function BaseHooks() {
  const [time, setTime] = useState(0)
  const intervalRef = useRef<NodeJS.Timeout>(null);
  
  const subComponentRef = useRef<RefHandle>(null);

  useMount(() => {
    subComponentRef.current?.focusInput();
  })

  useUnmount(() => {
    clearInterval(intervalRef.current!)
  })

  const start =() => {
    intervalRef.current = setInterval(() => {
      setTime(pre => pre+1)
    }, 1000)
  }

  const stop = () => {
    console.log('intervalRef.current: ', intervalRef.current)
    clearInterval(intervalRef.current!)
  }

  return ( <div>
    <h1>{time}</h1>
    <Button onClick={start}>开始</Button>
    <Button onClick={stop}>停止</Button>
    <div className="mb-4"></div>

    <Demo ref={subComponentRef} />
  </div> );
}

export default BaseHooks;