import { useEffect, useState } from 'react';
import { Card, Table, Tag, Typography, Spin, Empty } from 'antd';
import { FileTextOutlined } from '@ant-design/icons';
import api from '../../api/axios';

const { Title, Text } = Typography;
const statusColors = { pending: 'orange', approved: 'green', rejected: 'red', changes_requested: 'blue' };

export default function MyTopics() {
    const [topics, setTopics] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => { api.get('/topics').then(r => setTopics(r.data)).catch(() => { }).finally(() => setLoading(false)); }, []);

    const columns = [
        { title: 'Title', dataIndex: 'title', render: (t) => <Text strong style={{ color: '#f1f5f9' }}>{t}</Text> },
        { title: 'Domain', dataIndex: 'domain', render: (d) => <Tag color="purple">{d}</Tag> },
        { title: 'Supervisor', dataIndex: 'supervisor_name', render: (s) => s ? <Tag color="blue">{s}</Tag> : <Tag color="default">Not Assigned</Tag> },
        { title: 'Status', dataIndex: 'status', render: (s) => <Tag color={statusColors[s]}>{s.replace('_', ' ').toUpperCase()}</Tag> },
        { title: 'Admin Remarks', dataIndex: 'admin_remarks', render: (r) => r ? <Text style={{ color: '#94a3b8', fontSize: 12 }}>{r}</Text> : '—' },
        { title: 'Supervisor Remarks', dataIndex: 'supervisor_remarks', render: (r) => r ? <Text style={{ color: '#94a3b8', fontSize: 12 }}>{r}</Text> : '—' },
    ];

    return (
        <div className="page-content fade-in-up">
            <div className="page-header">
                <Title level={3} style={{ color: '#f1f5f9', margin: 0 }}><FileTextOutlined /> My Topics</Title>
                <Text style={{ color: '#94a3b8' }}>View and track your FYP topic submissions</Text>
            </div>
            <Card>
                {loading ? <Spin /> : topics.length === 0 ? <Empty description="No topics submitted yet." /> : (
                    <Table dataSource={topics} columns={columns} rowKey="id" pagination={false} />
                )}
            </Card>
        </div>
    );
}
