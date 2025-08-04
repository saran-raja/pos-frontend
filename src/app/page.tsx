'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Spin, Typography } from 'antd';
import { LoadingOutlined } from '@ant-design/icons';
import { isTokenValid } from './utils/authUtils';

const { Text } = Typography;

export default function HomePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = () => {
      const valid = isTokenValid();
        console.log('Token valid:', valid);

      if (valid) {
 
        router.replace('/auth/login');
      } else {
 
        router.replace('/auth/login');
      }
    };

    const timeout = setTimeout(() => {
      checkAuth();
    }, 300);

    return () => clearTimeout(timeout);
  }, [router]);

  return (
    <div
      style={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f9f9f9',
      }}
    >
      <Spin
        indicator={
          <LoadingOutlined style={{ fontSize: 48, color: '#1890ff' }} spin />
        }
      />
      <Text type="secondary" style={{ fontSize: 16 }}>
        Checking your session...
      </Text>
    </div>
  );
}
