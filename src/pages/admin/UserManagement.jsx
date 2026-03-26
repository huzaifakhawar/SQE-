import { useEffect, useState } from 'react';
import { Card, Table, Tag, Button, Modal, Form, Input, Select, Space, Typography, message, Switch } from 'antd';
import { UserAddOutlined, SearchOutlined } from '@ant-design/icons';
import api from '../../api/axios';

const { Title, Text } = Typography;
const { Option } = Select;

const roleColors = { admin: 'green', student: 'purple', supervisor: 'blue', committee: 'orange' };

export default function UserManagement() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modal, setModal] = useState(false);
    const [form] = Form.useForm();
    const [search, setSearch] = useState('');
    const [roleFilter, setRoleFilter] = useState(null);

    const fetchUsers = () => { api.get('/users').then(r => setUsers(r.data)).catch(() => { }).finally(() => setLoading(false)); };
    useEffect(() => { fetchUsers(); }, []);

    const handleCreate = async (values) => {
        try {
            await api.post('/users', values);
            message.success('User created!'); setModal(false); form.resetFields(); fetchUsers();
        } catch (err) { message.error(err.response?.data?.message || 'Failed.'); }
    };

    const toggleActive = async (id, val) => {
        try { await api.put(`/users/${id}`, { is_active: val }); fetchUsers(); } catch { message.error('Failed.'); }
    };

    const filtered = users.filter(u => {
        const matchSearch = !search || u.name?.toLowerCase().includes(search.toLowerCase()) || u.email?.toLowerCase().includes(search.toLowerCase());
        const matchRole = !roleFilter || u.role === roleFilter;
        return matchSearch && matchRole;
    });

    const columns = [
        { title: 'Name', dataIndex: 'name', render: n => <Text strong style={{ color: '#f1f5f9' }}>{n}</Text> },
        { title: 'Email', dataIndex: 'email', render: e => <Text style={{ color: '#94a3b8' }}>{e}</Text> },
        { title: 'Role', dataIndex: 'role', render: r => <Tag color={roleColors[r]}>{r.toUpperCase()}</Tag> },
        { title: 'Department', dataIndex: 'department', render: d => <Text style={{ color: '#94a3b8' }}>{d || '—'}</Text> },
        { title: 'Active', dataIndex: 'is_active', render: (v, r) => <Switch checked={!!v} onChange={val => toggleActive(r.id, val)} size="small" /> },
    ];

    return (
        <div className="page-content fade-in-up">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <div>
                    <Title level={3} style={{ color: '#f1f5f9', margin: 0 }}>User Management</Title>
                    <Text style={{ color: '#94a3b8' }}>Manage all system users by role</Text>
                </div>
                <Button type="primary" icon={<UserAddOutlined />} onClick={() => setModal(true)}>Add User</Button>
            </div>
            <Card>
                <Space style={{ marginBottom: 16 }}>
                    <Input prefix={<SearchOutlined />} placeholder="Search users..." value={search} onChange={e => setSearch(e.target.value)} style={{ width: 260 }} />
                    <Select placeholder="Filter by role" allowClear onChange={setRoleFilter} style={{ width: 160 }}>
                        {['admin', 'student', 'supervisor', 'committee'].map(r => <Option key={r} value={r}>{r.toUpperCase()}</Option>)}
                    </Select>
                </Space>
                <Table dataSource={filtered} columns={columns} rowKey="id" loading={loading} />
            </Card>

            <Modal title="Add New User" open={modal} onCancel={() => { setModal(false); form.resetFields(); }} footer={null}>
                <Form form={form} layout="vertical" onFinish={handleCreate}>
                    <Form.Item name="name" label="Full Name" rules={[{ required: true }]}><Input /></Form.Item>
                    <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email' }]}><Input /></Form.Item>
                    <Form.Item name="password" label="Password" rules={[{ required: true, min: 6 }]}><Input.Password /></Form.Item>
                    <Form.Item name="role" label="Role" rules={[{ required: true }]}>
                        <Select>{['admin', 'student', 'supervisor', 'committee'].map(r => <Option key={r} value={r}>{r.toUpperCase()}</Option>)}</Select>
                    </Form.Item>
                    <Form.Item name="department" label="Department"><Input /></Form.Item>
                    <Form.Item name="expertise" label="Expertise (for supervisors)"><Input placeholder="e.g., Machine Learning, AI" /></Form.Item>
                    <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                        <Button onClick={() => setModal(false)}>Cancel</Button>
                        <Button type="primary" htmlType="submit">Create User</Button>
                    </div>
                </Form>
            </Modal>
        </div>
    );
}
