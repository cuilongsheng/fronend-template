import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
import { Button, Form, Input, Modal, Popconfirm, Table } from 'antd'
import { useCreateUser, useDeleteUser, useUpdateUser, useUsers } from '@/hooks/useUsers'
import TestData from './testData'

const PAGE_SIZE = 10
export default function Users() {
  // URL 驱动分页
  const [searchParams, setSearchParams] = useSearchParams()
  const page = Number(searchParams.get('page') || 1)

  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState<any>(null)

  // CRUD
  const { data, isPending } = useUsers(page, PAGE_SIZE)
  const createMutation = useCreateUser()
  const updateMutation = useUpdateUser()
  const deleteMutation = useDeleteUser()

  const [form] = Form.useForm()

  // 删除后自动回退逻辑
  const isDeleting = deleteMutation.isSuccess
  useEffect(() => {
    if (!isDeleting || !data) return
  
    const total = data.pagination?.total ?? 0
    const maxPage = Math.max(1, Math.ceil(total / PAGE_SIZE))
  
    if (page > maxPage) {
      setSearchParams({ page: String(maxPage) })
    }
  }, [data, isDeleting])

  const handleSubmit = async () => {
    const values = await form.validateFields()

    if (editing) {
      await updateMutation.mutateAsync({
        id: editing.id,
        data: values,
      })
    } else {
      await createMutation.mutateAsync(values)
    }

    setOpen(false)
    form.resetFields()
  }
  const handleDelete = async (id: string) => {
    await deleteMutation.mutateAsync(id)
  }
  const columns = [
    { title: '姓名', dataIndex: 'name' },
    { title: '邮箱', dataIndex: 'email' },
    {
      title: '操作',
      render: (_: any, record: any) => (
        <>
          <Button
            size='small'
            className='mr-1'
            onClick={() => {
              setEditing(record)
              form.setFieldsValue(record)
              setOpen(true)
            }}
          >
            编辑
          </Button>

          <Popconfirm
          title="确认删除？"
          onConfirm={() => handleDelete(record.id)}
        >
          <Button size='small' danger>删除</Button>
        </Popconfirm>
        </>
      ),
    },
  ]
  return (
    <>
      <Button
        type="primary"
        className='float-right mb-2'
        onClick={() => {
          setEditing(null)
          setOpen(true)
        }}
      >
        新建用户
      </Button>

      <Table
        loading={isPending}
        columns={columns}
        dataSource={data?.list}
        pagination={{
          size: 'small',
          current: page,
          total: data?.pagination.total,
          pageSize: PAGE_SIZE,
          onChange: (p) => {
            setSearchParams({ page: String(p) })
          },
        }}
        rowKey="id"
      />

      <TestData />

      <Modal open={open} onOk={handleSubmit} onCancel={() => setOpen(false)}>
        <Form form={form}>
          <Form.Item name="name" label="姓名" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="email" label="邮箱">
            <Input />
          </Form.Item>
          {!editing ? (
            <Form.Item name="password" label="密码">
              <Input />
            </Form.Item>
          ) : null}
        </Form>
      </Modal>
    </>
  )
}
