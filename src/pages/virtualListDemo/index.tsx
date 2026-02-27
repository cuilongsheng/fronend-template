import VirtualList from "@/components/VirtualList";

// import { List, type RowComponentProps } from 'react-window'
const createNames = () => Array.from({ length: 1000 }, (_, i) => `${i + 1}`)

// const RowComponent = ({
//   index,
//   data,
// }: RowComponentProps<{
//   data: string[]
// }>) => {
//   return (
//     <div className="flex items-center justify-between">
//       <div className="text-2xs h-[65px] w-40 text-black">{`${index + 1} of ${data.length}`}</div>
//     </div>
//   )
// }

// const virtualList = () => {
//   const [data, setData] = useState<string[]>(createNames)
//   return (
//     <List rowComponent={RowComponent} rowCount={data.length} rowHeight={25} rowProps={{ data }} />
//   )
// }



const list =  createNames();
const renderItem = (item: string) => <div className="bg-gray-300 w-100 h-[49px]">{item}</div>
const VirtualListDemo = () => {
  return (
    <VirtualList data={list} containerHeight={500} itemHeight={50} overscan={4} renderItem={renderItem}  />
  )
}
export default VirtualListDemo
