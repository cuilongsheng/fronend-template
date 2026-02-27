import { register } from '@/api/auth';
import type { Author } from '@/types/author';
import { Button, Form, Input, type FormProps } from 'antd'
import { useNavigate } from 'react-router';

export default function Register() {
  const navigate = useNavigate();
  
  const onFinish: FormProps<{email:string, password:string}>['onFinish'] = async (values) => {
    await register({email: values.email, password: values.password} as Author);
    navigate('/login');
  }
  return (
    <div className="login-container">
      <div className="mb-8 font-bold text-3xl text-center">注册</div>
      <Form className="login-form" onFinish={onFinish}>
        <Form.Item
          name="email"
          label="邮箱"
          rules={[{ required: true, message: '请输入邮箱!' }]}
        >
          <Input placeholder="邮箱" />
        </Form.Item>
        <Form.Item
          name="password"
          label="密码"
          rules={[{ required: true, message: '请输入密码!' }]}
        >
          <Input placeholder="密码" />
        </Form.Item>
        <Button type="primary" htmlType="submit" className="login-button">
          提交
        </Button>
      </Form>
    </div>
  )
}
