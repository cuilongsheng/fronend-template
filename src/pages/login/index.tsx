import { Button, Form, Input, type FormProps } from 'antd'
import { useFetcher, useNavigate } from 'react-router';

export default function Login() {
  const navigate = useNavigate();
  const fetcher = useFetcher();
 

  const onFinish: FormProps<{email:string, password:string}>['onFinish'] = async (values) => {
    fetcher.submit({email: values.email, password: values.password}, { action: "/login", method: "post" })
  }
  return (
    <div className="login-container">
      <div className="mb-8 font-bold text-3xl text-center">登录</div>
      <Form className="login-form" onFinish={onFinish}>
        <Form.Item
          name="email"
          label="Email"
          rules={[{ required: true, message: 'Please input your email!' }]}
        >
          <Input placeholder="Email" />
        </Form.Item>
        <Form.Item
          name="password"
          label="Password"
          rules={[{ required: true, message: 'Please input your password!' },() => ({
            validator(_, value) {
              if (!value || value.length == 4) {
                return Promise.resolve();
              }
              return Promise.reject(new Error('The password‘s length that you entered is more then 4!'));
            },
          })]}
        >
          <Input placeholder="Password" />
        </Form.Item>
        <div className='flex justify-between'>
        <Button type="primary" htmlType="submit" className="login-button">
          登录
        </Button>
        <Button type='link' onClick={() => {navigate('/register')}}>注册</Button>
        </div>
      </Form>
      
    </div>
  )
}
