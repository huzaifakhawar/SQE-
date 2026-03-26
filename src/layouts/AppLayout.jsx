import { useState, useEffect } from 'react';
import { Layout, Menu, Avatar, Button, Badge, Dropdown, Space, Typography } from 'antd';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
    DashboardOutlined, FileTextOutlined, UserOutlined, TeamOutlined,
    ScheduleOutlined, TrophyOutlined, BellOutlined, LogoutOutlined,
    MenuFoldOutlined, MenuUnfoldOutlined, BookOutlined, AuditOutlined,
    SolutionOutlined, BarChartOutlined, CloudUploadOutlined, CheckCircleOutlined
} from '@ant-design/icons';
import { useAuth } from '../contexts/AuthContext';
import api from '../api/axios';

const { Sider, Header, Content } = Layout;
const { Text } = Typography;

const roleMenus = {
    student: [
        { key: '/student/dashboard', icon: <DashboardOutlined />, label: 'Dashboard' },
        { key: '/student/submit-topic', icon: <FileTextOutlined />, label: 'Submit Topic' },
        { key: '/student/my-topics', icon: <BookOutlined />, label: 'My Topics' },
        { key: '/student/upload-report', icon: <CloudUploadOutlined />, label: 'Upload Report' },
        { key: '/student/my-results', icon: <TrophyOutlined />, label: 'My Results' },
        { key: '/student/notifications', icon: <BellOutlined />, label: 'Notifications' },
    ],
    supervisor: [
        { key: '/supervisor/dashboard', icon: <DashboardOutlined />, label: 'Dashboard' },
        { key: '/supervisor/assigned-topics', icon: <SolutionOutlined />, label: 'Assigned Topics' },
        { key: '/supervisor/propose-schedule', icon: <ScheduleOutlined />, label: 'Propose Schedule' },
        { key: '/supervisor/report-review', icon: <AuditOutlined />, label: 'Report Review' },
        { key: '/supervisor/notifications', icon: <BellOutlined />, label: 'Notifications' },
    ],
    admin: [
        { key: '/admin/dashboard', icon: <DashboardOutlined />, label: 'Dashboard' },
        { key: '/admin/all-topics', icon: <FileTextOutlined />, label: 'All Topics' },
        { key: '/admin/allocate', icon: <TeamOutlined />, label: 'Allocate Supervisor' },
        { key: '/admin/allocation-list', icon: <CheckCircleOutlined />, label: 'Allocation List' },
        { key: '/admin/users', icon: <UserOutlined />, label: 'User Management' },
        { key: '/admin/notifications', icon: <BellOutlined />, label: 'Notifications' },
    ],
    committee: [
        { key: '/committee/dashboard', icon: <DashboardOutlined />, label: 'Dashboard' },
        { key: '/committee/schedule', icon: <ScheduleOutlined />, label: 'Schedule' },
        { key: '/committee/marks-entry', icon: <BarChartOutlined />, label: 'Marks Entry' },
        { key: '/committee/final-grades', icon: <TrophyOutlined />, label: 'Final Grades' },
        { key: '/committee/notifications', icon: <BellOutlined />, label: 'Notifications' },
    ],
};

const roleLabels = { student: 'Student', supervisor: 'Supervisor', admin: 'Admin', committee: 'Committee' };
const roleColors = { student: '#6366f1', supervisor: '#0ea5e9', admin: '#10b981', committee: '#f59e0b' };

export default function AppLayout() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [collapsed, setCollapsed] = useState(false);
    const [unread, setUnread] = useState(0);

    useEffect(() => {
        const fetchUnread = async () => {
            try {
                const { data } = await api.get('/notifications/unread-count');
                setUnread(data.count);
            } catch { }
        };
        fetchUnread();
        const interval = setInterval(fetchUnread, 30000);
        return () => clearInterval(interval);
    }, []);

    const menus = roleMenus[user?.role] || [];
    const selectedKeys = [location.pathname];

    const handleLogout = () => { logout(); navigate('/login'); };

    const userMenu = [
        { key: 'profile', label: <span style={{ color: '#94a3b8' }}>{user?.email}</span>, disabled: true },
        { type: 'divider' },
        { key: 'logout', icon: <LogoutOutlined />, label: 'Logout', danger: true, onClick: handleLogout },
    ];

    return (
        <Layout style={{ minHeight: '100vh' }}>
            <Sider
                trigger={null}
                collapsible
                collapsed={collapsed}
                width={240}
                style={{ background: '#1e293b', borderRight: '1px solid #334155', position: 'fixed', height: '100vh', zIndex: 100, overflow: 'auto' }}
            >
                {/* Logo */}
                <div style={{ padding: '20px 16px', borderBottom: '1px solid #334155', minHeight: 80, display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: 18 }}>🎓</div>
                    {!collapsed && (
                        <div>
                            <div style={{ fontWeight: 800, fontSize: 14, color: '#f1f5f9', lineHeight: 1.2 }}>FYP Manager</div>
                            <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 2 }}>Process System</div>
                        </div>
                    )}
                </div>

                {/* Role badge */}
                {!collapsed && (
                    <div style={{ padding: '12px 16px', borderBottom: '1px solid #334155' }}>
                        <div style={{ background: `${roleColors[user?.role]}20`, border: `1px solid ${roleColors[user?.role]}40`, borderRadius: 8, padding: '8px 12px', display: 'flex', alignItems: 'center', gap: 8 }}>
                            <div style={{ width: 8, height: 8, borderRadius: '50%', background: roleColors[user?.role] }} />
                            <span style={{ fontSize: 12, fontWeight: 600, color: roleColors[user?.role] }}>{roleLabels[user?.role]}</span>
                        </div>
                    </div>
                )}

                <Menu
                    theme="dark"
                    mode="inline"
                    selectedKeys={selectedKeys}
                    items={menus}
                    onClick={({ key }) => navigate(key)}
                    style={{ border: 'none', padding: '8px 0', background: 'transparent' }}
                />
            </Sider>

            <Layout style={{ marginLeft: collapsed ? 80 : 240, transition: 'margin 0.2s' }}>
                <Header style={{ background: '#1e293b', borderBottom: '1px solid #334155', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', position: 'sticky', top: 0, zIndex: 99 }}>
                    <Button
                        type="text"
                        icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                        onClick={() => setCollapsed(!collapsed)}
                        style={{ color: '#94a3b8', fontSize: 16 }}
                    />
                    <Dropdown menu={{ items: userMenu }} placement="bottomRight">
                        <Space style={{ cursor: 'pointer' }}>
                            <Badge count={unread} size="small">
                                <BellOutlined style={{ fontSize: 18, color: '#94a3b8', marginRight: 8 }} onClick={() => navigate(`/${user?.role}/notifications`)} />
                            </Badge>
                            <Avatar style={{ background: roleColors[user?.role], fontWeight: 700 }}>
                                {user?.name?.[0]?.toUpperCase()}
                            </Avatar>
                            <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.2 }}>
                                <Text style={{ color: '#f1f5f9', fontSize: 13, fontWeight: 600 }}>{user?.name}</Text>
                                <Text style={{ color: '#94a3b8', fontSize: 11 }}>{roleLabels[user?.role]}</Text>
                            </div>
                        </Space>
                    </Dropdown>
                </Header>
                <Content style={{ background: '#0f172a', minHeight: 'calc(100vh - 64px)' }}>
                    <Outlet />
                </Content>
            </Layout>
        </Layout>
    );
}
