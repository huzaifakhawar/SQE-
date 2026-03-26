import { useEffect, useState } from 'react';
import { Row, Col, Card, Statistic, Tag, Typography, Timeline, Empty } from 'antd';
import { FileTextOutlined, CheckCircleOutlined, ClockCircleOutlined, TrophyOutlined } from '@ant-design/icons';
import api from '../../api/axios';
import { useAuth } from '../../contexts/AuthContext';

const { Title, Text } = Typography;

export default function StudentDashboard() {
    const { user } = useAuth();
    const [topics, setTopics] = useState([]);
    const [results, setResults] = useState([]);
    const [notifications, setNotifications] = useState([]);

    useEffect(() => {
        api.get('/topics').then(r => setTopics(r.data)).catch(() => { });
        api.get('/evaluations').then(r => setResults(r.data)).catch(() => { });
        api.get('/notifications').then(r => setNotifications(r.data.slice(0, 5))).catch(() => { });
    }, []);

    const myTopic = topics[0];
    const myEval = results[0];

    const statusColor = { pending: 'orange', approved: 'green', rejected: 'red', changes_requested: 'blue' };

    return (
        <div className="page-content fade-in-up">
            <div className="page-header">
                <Title level={3} style={{ color: '#f1f5f9', margin: 0 }}>Welcome back, {user?.name} 👋</Title>
                <Text style={{ color: '#94a3b8' }}>Track your FYP progress from here</Text>
            </div>

            <Row gutter={[16, 16]}>
                <Col xs={24} sm={12} lg={6}>
                    <Card className="stat-card-purple" bodyStyle={{ padding: 20 }}>
                        <Statistic title="Topic Status" value={myTopic ? myTopic.status.replace('_', ' ').toUpperCase() : 'NOT SUBMITTED'} prefix={<FileTextOutlined />} valueStyle={{ fontSize: 18 }} />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card className="stat-card-blue" bodyStyle={{ padding: 20 }}>
                        <Statistic title="Supervisor" value={myTopic?.supervisor_name || 'Not Assigned'} prefix={<CheckCircleOutlined />} valueStyle={{ fontSize: 16 }} />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card className="stat-card-green" bodyStyle={{ padding: 20 }}>
                        <Statistic title="Eval Date" value={myEval?.scheduled_date || 'TBD'} prefix={<ClockCircleOutlined />} valueStyle={{ fontSize: 18 }} />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card className="stat-card-orange" bodyStyle={{ padding: 20 }}>
                        <Statistic title="Final Grade" value={myEval?.final_grade || '—'} prefix={<TrophyOutlined />} valueStyle={{ fontSize: 28, fontWeight: 800 }} />
                    </Card>
                </Col>
            </Row>

            <Row gutter={[16, 16]} style={{ marginTop: 20 }}>
                <Col xs={24} lg={14}>
                    <Card title="My FYP Topic" extra={myTopic && <Tag color={statusColor[myTopic.status]}>{myTopic.status.replace('_', ' ')}</Tag>}>
                        {myTopic ? (
                            <div>
                                <Title level={5} style={{ color: '#f1f5f9' }}>{myTopic.title}</Title>
                                <Tag color="purple" style={{ marginBottom: 12 }}>{myTopic.domain}</Tag>
                                <Text style={{ color: '#94a3b8', display: 'block' }}>{myTopic.description}</Text>
                                {myTopic.admin_remarks && <div style={{ marginTop: 12, padding: 12, background: 'rgba(99,102,241,0.1)', borderRadius: 8 }}><Text style={{ color: '#94a3b8', fontSize: 12 }}>Admin Remarks: </Text><Text style={{ color: '#f1f5f9', fontSize: 12 }}>{myTopic.admin_remarks}</Text></div>}
                            </div>
                        ) : <Empty description="No topic submitted yet. Go to 'Submit Topic' to get started." />}
                    </Card>
                </Col>
                <Col xs={24} lg={10}>
                    <Card title="Recent Activity">
                        {notifications.length > 0 ? (
                            <Timeline items={notifications.map(n => ({ color: n.type === 'success' ? 'green' : n.type === 'error' ? 'red' : 'blue', children: <><Text style={{ color: '#f1f5f9', fontSize: 13, fontWeight: 600 }}>{n.title}</Text><br /><Text style={{ color: '#94a3b8', fontSize: 12 }}>{n.message}</Text></> }))} />
                        ) : <Empty description="No recent activity" />}
                    </Card>
                </Col>
            </Row>

            {myEval && (
                <Row gutter={[16, 16]} style={{ marginTop: 20 }}>
                    <Col xs={24}>
                        <Card title="Evaluation Results">
                            <Row gutter={16}>
                                {[['Presentation', myEval.presentation_marks], ['Report', myEval.report_marks], ['Viva', myEval.viva_marks]].map(([label, val]) => (
                                    <Col span={8} key={label}>
                                        <div style={{ textAlign: 'center', padding: 16, background: '#243044', borderRadius: 10 }}>
                                            <Text style={{ color: '#94a3b8', fontSize: 13 }}>{label} Marks</Text>
                                            <div style={{ fontSize: 32, fontWeight: 700, color: val ? '#6366f1' : '#475569' }}>{val ?? '—'}</div>
                                            <Text style={{ color: '#94a3b8', fontSize: 11 }}>/ 100</Text>
                                        </div>
                                    </Col>
                                ))}
                            </Row>
                        </Card>
                    </Col>
                </Row>
            )}
        </div>
    );
}
