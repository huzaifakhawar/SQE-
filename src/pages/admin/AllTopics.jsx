import { useEffect, useState } from 'react';
import { Card, Table, Tag, Button, Modal, Form, Input, Space, Typography, message, Select } from 'antd';
import { SearchOutlined, CheckOutlined, CloseOutlined, EditOutlined } from '@ant-design/icons';
import api from '../../api/axios';

const { Title, Text } = Typography;
const { TextArea } = Input;

const statusColors = { pending: 'orange', approved: 'green', rejected: 'red', changes_requested: 'blue' };

export default function AllTopics() {
    const [topics, setTopics] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [selectedTopic, setSelectedTopic] = useState(null);
    const [actionType, setActionType] = useState('');
    const [form] = Form.useForm();

    const fetchTopics = () => { api.get('/topics').then(r => setTopics(r.data)).catch(() => { }).finally(() => setLoading(false)); };
    useEffect(() => { fetchTopics(); }, []);

    const handleAction = async ({ admin_remarks }) => {
        try {
            if (actionType === 'approve') await api.put(`/topics/${selectedTopic.id}/approve`, { admin_remarks });
            else if (actionType === 'reject') await api.put(`/topics/${selectedTopic.id}/reject`, { admin_remarks });
            else await api.put(`/topics/${selectedTopic.id}/request-changes`, { remarks: admin_remarks });
            message.success('Action successful.'); setSelectedTopic(null); form.resetFields(); fetchTopics();
        } catch (err) { message.error(err.response?.data?.message || 'Failed.'); }
    };

    const filtered = topics.filter(t => !search || t.title?.toLowerCase().includes(search.toLowerCase()) || t.student_name?.toLowerCase().includes(search.toLowerCase()));

    const columns = [
        { title: 'Student', dataIndex: 'student_name', render: (n, r) => <div><Text strong style={{ color: '#f1f5f9' }}>{n}</Text><br /><Text style={{ color: '#94a3b8', fontSize: 11 }}>{r.student_dept}</Text></div> },
        { title: 'Title', dataIndex: 'title', render: t => <Text style={{ color: '#f1f5f9' }}>{t}</Text> },
        { title: 'Domain', dataIndex: 'domain', render: d => <Tag color="purple">{d}</Tag> },
        { title: 'Supervisor', dataIndex: 'supervisor_name', render: s => s ? <Tag color="blue">{s}</Tag> : <Tag color="default">Unassigned</Tag> },
        { title: 'Status', dataIndex: 'status', render: s => <Tag color={statusColors[s]}>{s.replace('_', ' ').toUpperCase()}</Tag> },
        {
            title: 'Actions', render: (_, r) => (
                <Space>
                    <Button size="small" icon={<CheckOutlined />} style={{ color: '#10b981', borderColor: '#10b981' }} onClick={() => { setSelectedTopic(r); setActionType('approve'); }}>Approve</Button>
                    <Button size="small" icon={<CloseOutlined />} danger onClick={() => { setSelectedTopic(r); setActionType('reject'); }}>Reject</Button>
                    <Button size="small" icon={<EditOutlined />} onClick={() => { setSelectedTopic(r); setActionType('changes'); }}>Changes</Button>
                </Space>
            )
        },
    ];

    return (
        <div className="page-content fade-in-up">
            <div className="page-header">
                <Title level={3} style={{ color: '#f1f5f9', margin: 0 }}>All Topic Submissions</Title>
                <Text style={{ color: '#94a3b8' }}>Review, approve, or reject student FYP proposals</Text>
            </div>
            <Card>
                <Input prefix={<SearchOutlined />} placeholder="Search by student or topic..." value={search} onChange={e => setSearch(e.target.value)} style={{ maxWidth: 380, marginBottom: 16 }} />
                <Table dataSource={filtered} columns={columns} rowKey="id" loading={loading} />
            </Card>

            <Modal title={`${actionType === 'approve' ? '✅ Approve' : actionType === 'reject' ? '❌ Reject' : '🔄 Request Changes'}: ${selectedTopic?.title}`}
                open={!!selectedTopic} onCancel={() => { setSelectedTopic(null); form.resetFields(); }} footer={null} width={560}>
                <Form form={form} layout="vertical" onFinish={handleAction}>
                    <Form.Item name="admin_remarks" label="Remarks to Student">
                        <TextArea rows={4} placeholder="Provide feedback or reason..." />
                    </Form.Item>
                    <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                        <Button onClick={() => setSelectedTopic(null)}>Cancel</Button>
                        <Button type="primary" htmlType="submit"
                            style={actionType === 'reject' ? { background: '#ef4444', borderColor: '#ef4444' } : undefined}>
                            Confirm {actionType}
                        </Button>
                    </div>
                </Form>
            </Modal>
        </div>
    );
}
