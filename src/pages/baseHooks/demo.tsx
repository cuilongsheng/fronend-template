// useActionState

import { forwardRef, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { useDebounce, useMemoizedFn, useMount } from 'ahooks'
import { Button, Input, type InputRef } from 'antd'
import { nanoid } from 'nanoid'

type Item = {
  id: string
  value: string
  isNew: boolean
}
const initItems = [
  {
    value: 'item-' + 'xxxxxxxx',
  },
]
const createItems = (): Item[] => {
  console.log('createItems')
  return initItems.map(v => ({
    ...v,
    id: nanoid(),
    isNew: false,
  }))
}
  
export type RefHandle = {
  focusInput: () => void
}
const Demo=forwardRef<RefHandle>((_, ref)=> {
  const [list, setList] = useState<Item[]>(createItems) // createItems只执行一次
  const [searchText, setSearchText] = useState<string>();

  const [itemValue, setItemValue] = useState<string>();
  const inputRef = useRef<InputRef>(null);

  useImperativeHandle(ref, () => {
    return {
      focusInput
    }
  })

  // useMount(() => {
  //   inputRef.current?.focus();
  // })

  const focusInput = () => {
    inputRef.current?.focus();
  }
  const add = useMemoizedFn(() => {
    if(!itemValue) {
      return
    }
    setList(pre => {
      // 随机在头部或者尾部插入一个item
      const item = {
        value: `item-${itemValue}`,
        id: nanoid(),
        isNew: true,
      }
      const randomFlag = Math.random() > 0.5
      const _prestate = pre.map(v => ({ ...v, isNew: v.isNew ? false : v.isNew }))
      setItemValue('')
      if (randomFlag) {
        return [..._prestate, item]
      }
      return [item, ..._prestate]
    })
  })

  const removeItem = useMemoizedFn((id: string) => {
    setList(pre => pre.filter(v => v.id !== id))
  })
  const searchValue = useDebounce(searchText, {
    wait: 300,
    leading: false,
    trailing: true,
  })

  const filterList = useMemo(() => {
    if (!searchValue?.trim()) {
      return list
    }
    const keyword = searchValue.toLowerCase().trim()
    return list.filter(item => item.value?.toLowerCase().includes(keyword))
  }, [list, searchValue])
  return (
    <>
      <Input value={itemValue} onChange={e=>setItemValue(e.target.value)} ref={inputRef}></Input>
      <Button className='mb-4' onClick={add}>Add Item</Button>
      <Input placeholder="搜索" value={searchText} onChange={e => setSearchText(e.target.value)} />
      {/* 列表 */}
      <ul className='mt-2'>
        {filterList.map((v: Item) => (
          <li key={v.id} className="flex w-full min-w-[300px] flex-row justify-between">
            <div>{v.isNew ? 'New' : ''}</div>
            <div>{v.value}</div>
            <div
              className="bold text-black hover:cursor-pointer hover:text-blue-600"
              onClick={() => removeItem(v.id)}
            >
              x
            </div>
          </li>
        ))}
      </ul>
    </>
  )
})

export default Demo
