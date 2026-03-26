import { useEffect, useState } from 'react';
import { List, Button, Badge, Typography, Space, Empty, Spin, Tag } from 'antd';
import { BellOutlined, CheckOutlined } from '@ant-design/icons';
import api from '../api/axios';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
dayjs.extend(relativeTime);

const { Title, Text } = Typography;
const typeColors = { info: 'blue', success: 'green', warning: 'orange', error: 'red' };

export default function Notifications() {
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchNotifications = async () => {
        try {
            const { data } = await api.get('/notifications');
            setNotifications(data);
        } catch { } finally { setLoading(false); }
    };

    const markRead = async (id) => {
        await api.put(`/notifications/${id}/read`);
        setNotifications(prev => prev.map(n => n.id === id ? { ...n, is_read: true } : n));
    };

    const markAll = async () => {
        await api.put('/notifications/read-all');
        setNotifications(prev => prev.map(n => ({ ...n, is_read: true })));
    };

    useEffect(() => { fetchNotifications(); }, []);

    return (
        <div className="page-content">
            <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <Title level={3} style={{ color: '#f1f5f9', margin: 0 }}><BellOutlined /> Notifications</Title>
                    <Text style={{ color: '#94a3b8' }}>Stay updated with your FYP activities</Text>
                </div>
                <Button icon={<CheckOutlined />} onClick={markAll} size="small" style={{ background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.3)', color: '#a5b4fc' }}>
                    Mark all read
                </Button>
            </div>

            {loading ? <Spin size="large" style={{ display: 'block', textAlign: 'center', marginTop: 60 }} /> :
                notifications.length === 0 ? <Empty description="No notifications yet" style={{ marginTop: 80 }} /> :
                    <div>
                        {notifications.map(n => (
                            <div key={n.id} className={`notif-item ${!n.is_read ? 'unread' : ''}`} onClick={() => !n.is_read && markRead(n.id)}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                    <div className="notif-title">{!n.is_read && <Badge color="blue" style={{ marginRight: 6 }} />}{n.title}</div>
                                    <Tag color={typeColors[n.type] || 'default'} style={{ fontSize: 10, marginLeft: 8, flexShrink: 0 }}>{n.type}</Tag>
                                </div>
                                <div className="notif-msg">{n.message}</div>
                                <div className="notif-time">{dayjs(n.created_at).fromNow()}</div>
                            </div>
                        ))}
                    </div>
            }
        </div>
    );
}
