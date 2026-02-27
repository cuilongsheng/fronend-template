import { useUsers } from "@/hooks/useUsers";
import type { User } from "@/types/user";

function TestData() {
  const { data, isPending } = useUsers(1, 10)
  return (<>
    <ul>
      {data?.list?.length && data.list.map((d: User) => <li key={d.id}>{d.name}</li>)}
    </ul>
  </> );
}

export default TestData;