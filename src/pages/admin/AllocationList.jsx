import { useEffect, useState } from 'react';
import { Card, Table, Tag, Button, Typography, Space, message } from 'antd';
import { CheckCircleOutlined, DownloadOutlined } from '@ant-design/icons';
import api from '../../api/axios';

const { Title, Text } = Typography;

export default function AllocationList() {
    const [allocations, setAllocations] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchAllocations = () => { api.get('/allocations').then(r => setAllocations(r.data)).catch(() => { }).finally(() => setLoading(false)); };
    useEffect(() => { fetchAllocations(); }, []);

    const exportCSV = () => {
        const rows = [['Student', 'Email', 'Supervisor', 'Topic', 'Status', 'Date']];
        allocations.forEach(a => rows.push([a.student_name, a.student_email, a.supervisor_name, a.topic_title, a.status, new Date(a.created_at).toLocaleDateString()]));
        const csv = rows.map(r => r.join(',')).join('\n');
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a'); a.href = url; a.download = 'allocation_list.csv'; a.click();
        URL.revokeObjectURL(url);
    };

    const columns = [
        { title: 'Student', dataIndex: 'student_name', render: (n, r) => <div><Text strong style={{ color: '#f1f5f9' }}>{n}</Text><br /><Text style={{ color: '#94a3b8', fontSize: 11 }}>{r.student_email}</Text></div> },
        { title: 'Supervisor', dataIndex: 'supervisor_name', render: (n, r) => <div><Text style={{ color: '#f1f5f9' }}>{n}</Text><br /><Text style={{ color: '#94a3b8', fontSize: 11 }}>{r.expertise?.slice(0, 30)}</Text></div> },
        { title: 'Topic', dataIndex: 'topic_title', render: t => <Text style={{ color: '#94a3b8', fontSize: 12 }}>{t?.slice(0, 40)}...</Text> },
        { title: 'Domain', dataIndex: 'domain', render: d => <Tag color="purple">{d}</Tag> },
        { title: 'Status', dataIndex: 'status', render: s => <Tag color={s === 'confirmed' ? 'green' : s === 'rejected' ? 'red' : 'orange'}>{s.toUpperCase()}</Tag> },
        { title: 'Date', dataIndex: 'created_at', render: d => new Date(d).toLocaleDateString() },
    ];

    return (
        <div className="page-content fade-in-up">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <div>
                    <Title level={3} style={{ color: '#f1f5f9', margin: 0 }}><CheckCircleOutlined /> Allocation List</Title>
                    <Text style={{ color: '#94a3b8' }}>Final list of all student-supervisor allocations</Text>
                </div>
                <Button icon={<DownloadOutlined />} onClick={exportCSV} style={{ background: '#243044', borderColor: '#334155', color: '#f1f5f9' }}>Export CSV</Button>
            </div>
            <Card>
                <Table dataSource={allocations} columns={columns} rowKey="id" loading={loading} pagination={{ pageSize: 20 }} />
            </Card>
        </div>
    );
}
