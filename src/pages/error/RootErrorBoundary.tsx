import {
  useRouteError,
  isRouteErrorResponse
} from "react-router-dom";

export default function RootErrorBoundary() {
  const error = useRouteError();

  if (isRouteErrorResponse(error)) {
    return (
      <div>
        <h1>页面错误</h1>
        <p>状态码：{error.status}</p>
        <p>{error.statusText}</p>
      </div>
    );
  }

  // 可以是我们自己 throw 的 Error 对象
  if (error instanceof Error) {
    return (
      <div>
        <h1>错误</h1>
        <p>{error.message}</p>
      </div>
    );
  }

  return <h1>未知错误</h1>;
}