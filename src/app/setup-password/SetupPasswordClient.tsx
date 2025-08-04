'use client'

import { Form, Input, Button } from 'antd'
import { useState, useEffect } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { Wrapper, StyledCard, FooterText } from '../auth/login/style'
import { notification } from '@/components/ui-components/notification'

export default function SetupPasswordClient() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [form] = Form.useForm()
  const [token, setToken] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const t = searchParams!.get('token')
    if (t) setToken(t)
  }, [searchParams])

  const handleSubmit = async (values: { newPassword: string }) => {
    if (!token) {
      notification({
        type: 'error',
        message: 'Invalid Token',
        description: 'Token is missing or invalid.',
      })
      return
    }

    try {
      setLoading(true)
      const res = await fetch('http://localhost:3000/api/users/setup-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, newPassword: values.newPassword }),
      })

      if (res.ok) {
        notification({
          type: 'success',
          message: 'Password Set',
          description: 'You can now log in with your new password.',
        })
        router.replace('/auth/login')
      } else {
        let msg = 'Something went wrong'
        try {
          const data = await res.clone().json()
          msg = data?.message || msg
        } catch {}
        notification({
          type: 'error',
          message: 'Error',
          description: msg,
        })
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <Wrapper>
      <StyledCard title="Set Your Password">
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Form.Item
            label="New Password"
            name="newPassword"
            rules={[{ required: true, message: 'Please enter a new password' }]}
          >
            <Input.Password placeholder="Enter new password" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" block loading={loading}>
              Set Password
            </Button>
          </Form.Item>
        </Form>
        <FooterText>
          Already have an account? <a href="/auth/login">Login</a>
        </FooterText>
      </StyledCard>
    </Wrapper>
  )
}
