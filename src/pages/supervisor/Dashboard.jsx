import { useEffect, useState } from 'react';
import { Row, Col, Card, Statistic, Typography, Tag, Empty } from 'antd';
import { TeamOutlined, FileTextOutlined, ScheduleOutlined, CheckCircleOutlined } from '@ant-design/icons';
import { useAuth } from '../../contexts/AuthContext';
import api from '../../api/axios';

const { Title, Text } = Typography;

export default function SupervisorDashboard() {
    const { user } = useAuth();
    const [topics, setTopics] = useState([]);
    const [evaluations, setEvaluations] = useState([]);

    useEffect(() => {
        api.get('/topics').then(r => setTopics(r.data)).catch(() => { });
        api.get('/evaluations').then(r => setEvaluations(r.data)).catch(() => { });
    }, []);

    const pending = topics.filter(t => t.status === 'pending').length;
    const approved = topics.filter(t => t.status === 'approved').length;
    const upcoming = evaluations.filter(e => e.schedule_status !== 'completed').length;

    return (
        <div className="page-content fade-in-up">
            <div className="page-header">
                <Title level={3} style={{ color: '#f1f5f9', margin: 0 }}>Supervisor Dashboard 👨‍🏫</Title>
                <Text style={{ color: '#94a3b8' }}>Welcome back, {user?.name} — manage your FYP students</Text>
            </div>
            <Row gutter={[16, 16]}>
                <Col xs={24} sm={12} lg={6}><Card className="stat-card-purple"><Statistic title="Total Students" value={topics.length} prefix={<TeamOutlined />} /></Card></Col>
                <Col xs={24} sm={12} lg={6}><Card className="stat-card-blue"><Statistic title="Pending Review" value={pending} prefix={<FileTextOutlined />} /></Card></Col>
                <Col xs={24} sm={12} lg={6}><Card className="stat-card-green"><Statistic title="Approved Topics" value={approved} prefix={<CheckCircleOutlined />} /></Card></Col>
                <Col xs={24} sm={12} lg={6}><Card className="stat-card-orange"><Statistic title="Upcoming Evals" value={upcoming} prefix={<ScheduleOutlined />} /></Card></Col>
            </Row>

            <Row gutter={[16, 16]} style={{ marginTop: 20 }}>
                <Col xs={24} lg={14}>
                    <Card title="Assigned Students">
                        {topics.length === 0 ? <Empty /> : topics.map(t => (
                            <div key={t.id} style={{ padding: '12px 0', borderBottom: '1px solid #334155' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <Text strong style={{ color: '#f1f5f9' }}>{t.student_name}</Text>
                                        <Text style={{ color: '#94a3b8', fontSize: 12, display: 'block' }}>{t.title}</Text>
                                        <Tag color="purple" style={{ fontSize: 11, marginTop: 4 }}>{t.domain}</Tag>
                                    </div>
                                    <Tag color={t.status === 'approved' ? 'green' : t.status === 'rejected' ? 'red' : 'orange'}>
                                        {t.status.replace('_', ' ')}
                                    </Tag>
                                </div>
                            </div>
                        ))}
                    </Card>
                </Col>
                <Col xs={24} lg={10}>
                    <Card title="Evaluation Schedule">
                        {evaluations.length === 0 ? <Empty description="No evaluations scheduled" /> : evaluations.map(e => (
                            <div key={e.id} style={{ padding: '12px 0', borderBottom: '1px solid #334155' }}>
                                <Text strong style={{ color: '#f1f5f9', display: 'block' }}>{e.student_name}</Text>
                                <Text style={{ color: '#94a3b8', fontSize: 12 }}>{e.scheduled_date} {e.scheduled_time}</Text>
                                <br /><Text style={{ color: '#94a3b8', fontSize: 12 }}>{e.scheduled_venue}</Text>
                                <br /><Tag color={e.schedule_status === 'confirmed' ? 'green' : 'orange'} style={{ marginTop: 4 }}>{e.schedule_status}</Tag>
                            </div>
                        ))}
                    </Card>
                </Col>
            </Row>
        </div>
    );
}
