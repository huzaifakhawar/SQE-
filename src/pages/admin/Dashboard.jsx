import { useEffect, useState } from 'react';
import { Row, Col, Card, Statistic, Table, Tag, Button, Typography } from 'antd';
import { FileTextOutlined, TeamOutlined, UserOutlined, CheckCircleOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const { Title, Text } = Typography;
const CHART_COLORS = ['#6366f1', '#f59e0b', '#10b981', '#ef4444'];

export default function AdminDashboard() {
    const navigate = useNavigate();
    const [topics, setTopics] = useState([]);
    const [users, setUsers] = useState([]);
    const [allocations, setAllocations] = useState([]);

    useEffect(() => {
        api.get('/topics').then(r => setTopics(r.data)).catch(() => { });
        api.get('/users').then(r => setUsers(r.data)).catch(() => { });
        api.get('/allocations').then(r => setAllocations(r.data)).catch(() => { });
    }, []);

    const students = users.filter(u => u.role === 'student').length;
    const supervisors = users.filter(u => u.role === 'supervisor').length;
    const pending = topics.filter(t => t.status === 'pending').length;
    const approved = topics.filter(t => t.status === 'approved').length;
    const rejected = topics.filter(t => t.status === 'rejected').length;

    const pieData = [
        { name: 'Pending', value: pending },
        { name: 'Approved', value: approved },
        { name: 'Rejected', value: rejected },
        { name: 'Changes', value: topics.filter(t => t.status === 'changes_requested').length },
    ].filter(d => d.value > 0);

    const recentColumns = [
        { title: 'Student', dataIndex: 'student_name', render: n => <Text style={{ color: '#f1f5f9' }}>{n}</Text> },
        { title: 'Topic', dataIndex: 'title', render: t => <Text style={{ color: '#94a3b8', fontSize: 12 }}>{t?.slice(0, 40)}...</Text> },
        { title: 'Status', dataIndex: 'status', render: s => <Tag color={s === 'approved' ? 'green' : s === 'rejected' ? 'red' : 'orange'}>{s}</Tag> },
        { title: 'Action', render: () => <Button size="small" onClick={() => navigate('/admin/all-topics')}>Review</Button> },
    ];

    return (
        <div className="page-content fade-in-up">
            <div className="page-header">
                <Title level={3} style={{ color: '#f1f5f9', margin: 0 }}>Admin Dashboard 👨‍💼</Title>
                <Text style={{ color: '#94a3b8' }}>Manage all FYP activities and allocations</Text>
            </div>
            <Row gutter={[16, 16]}>
                <Col xs={24} sm={12} lg={6}><Card className="stat-card-purple"><Statistic title="Total Topics" value={topics.length} prefix={<FileTextOutlined />} /></Card></Col>
                <Col xs={24} sm={12} lg={6}><Card className="stat-card-blue"><Statistic title="Students" value={students} prefix={<UserOutlined />} /></Card></Col>
                <Col xs={24} sm={12} lg={6}><Card className="stat-card-green"><Statistic title="Supervisors" value={supervisors} prefix={<TeamOutlined />} /></Card></Col>
                <Col xs={24} sm={12} lg={6}><Card className="stat-card-orange"><Statistic title="Allocations Done" value={allocations.length} prefix={<CheckCircleOutlined />} /></Card></Col>
            </Row>
            <Row gutter={[16, 16]} style={{ marginTop: 20 }}>
                <Col xs={24} lg={10}>
                    <Card title="Topic Status Distribution">
                        {pieData.length > 0 ? (
                            <ResponsiveContainer width="100%" height={240}>
                                <PieChart>
                                    <Pie data={pieData} cx="50%" cy="50%" outerRadius={90} dataKey="value" label={({ name, value }) => `${name}: ${value}`} labelLine={false}>
                                        {pieData.map((_, i) => <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />)}
                                    </Pie>
                                    <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8 }} />
                                    <Legend />
                                </PieChart>
                            </ResponsiveContainer>
                        ) : <Text style={{ color: '#94a3b8' }}>No data yet</Text>}
                    </Card>
                </Col>
                <Col xs={24} lg={14}>
                    <Card title={`Recent Submissions (${topics.length})`} extra={<Button type="link" onClick={() => navigate('/admin/all-topics')}>View All</Button>}>
                        <Table dataSource={topics.slice(0, 5)} columns={recentColumns} rowKey="id" pagination={false} size="small" />
                    </Card>
                </Col>
            </Row>
        </div>
    );
}
