import { useEffect, useState } from 'react';
import { Row, Col, Card, Statistic, Table, Tag, Typography } from 'antd';
import { ScheduleOutlined, CheckCircleOutlined, ClockCircleOutlined, TeamOutlined } from '@ant-design/icons';
import { useAuth } from '../../contexts/AuthContext';
import api from '../../api/axios';

const { Title, Text } = Typography;

export default function CommitteeDashboard() {
    const { user } = useAuth();
    const [evaluations, setEvaluations] = useState([]);
    const [reports, setReports] = useState([]);

    useEffect(() => {
        api.get('/evaluations').then(r => setEvaluations(r.data)).catch(() => { });
        api.get('/reports').then(r => setReports(r.data)).catch(() => { });
    }, []);

    const pending = evaluations.filter(e => e.schedule_status !== 'completed' && !e.final_grade).length;
    const completed = evaluations.filter(e => e.schedule_status === 'completed').length;
    const pendingReports = reports.filter(r => r.committee_review_status === 'pending').length;

    const columns = [
        { title: 'Student', dataIndex: 'student_name', render: n => <Text style={{ color: '#f1f5f9' }}>{n}</Text> },
        { title: 'Topic', dataIndex: 'topic_title', render: t => <Text style={{ color: '#94a3b8', fontSize: 12 }}>{t}</Text> },
        { title: 'Date', dataIndex: 'scheduled_date' },
        { title: 'Venue', dataIndex: 'scheduled_venue' },
        { title: 'Status', dataIndex: 'schedule_status', render: s => <Tag color={s === 'confirmed' ? 'green' : s === 'completed' ? 'blue' : 'orange'}>{s}</Tag> },
        { title: 'Grade', dataIndex: 'final_grade', render: g => g ? <Tag color="green">{g}</Tag> : <Tag color="default">Pending</Tag> },
    ];

    return (
        <div className="page-content fade-in-up">
            <div className="page-header">
                <Title level={3} style={{ color: '#f1f5f9', margin: 0 }}>Committee Dashboard 🏛️</Title>
                <Text style={{ color: '#94a3b8' }}>Welcome, {user?.name} — manage evaluations and grades</Text>
            </div>
            <Row gutter={[16, 16]}>
                <Col xs={24} sm={12} lg={6}><Card className="stat-card-purple"><Statistic title="Total Assigned" value={evaluations.length} prefix={<TeamOutlined />} /></Card></Col>
                <Col xs={24} sm={12} lg={6}><Card className="stat-card-orange"><Statistic title="Pending Eval" value={pending} prefix={<ClockCircleOutlined />} /></Card></Col>
                <Col xs={24} sm={12} lg={6}><Card className="stat-card-green"><Statistic title="Completed" value={completed} prefix={<CheckCircleOutlined />} /></Card></Col>
                <Col xs={24} sm={12} lg={6}><Card className="stat-card-blue"><Statistic title="Reports to Review" value={pendingReports} prefix={<ScheduleOutlined />} /></Card></Col>
            </Row>
            <Card title="My Evaluation Assignments" style={{ marginTop: 20 }}>
                <Table dataSource={evaluations} columns={columns} rowKey="id" />
            </Card>
        </div>
    );
}
