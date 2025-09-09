import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Layout, Tabs } from 'antd';
import { MessageProvider } from './contexts/MessageContext';
import LoginPage from './pages/LoginPage';
import UserProfile from './pages/UserProfile';
import WelcomePage from './pages/WelcomePage';
import YearlySection from './pages/YearlySection';
import MonthlySection from './pages/MonthlySection';
import WeeklySection from './pages/WeeklySection';
import DailySection from './pages/DailySection';
import './App.css';
import './styles/global.css';
import './styles/antd-custom.css';

const { Header, Content } = Layout;
const { TabPane } = Tabs;

function App() {
    const [isAuthenticated, setIsAuthenticated] = useState(
        !!localStorage.getItem('authToken') // 检查本地存储的认证状态
    );
    const [userInfo, setUserInfo] = useState(null);

    // 从localStorage加载用户信息
    useEffect(() => {
        const storedUser = localStorage.getItem('userInfo');
        if (storedUser) {
            setUserInfo(JSON.parse(storedUser));
        }
    }, []);

    const handleLogin = (userData) => {
        localStorage.setItem('authToken', userData.authToken); // 实际项目中存储JWT
        localStorage.setItem('userInfo', JSON.stringify(userData)); // 存储用户信息
        setIsAuthenticated(true);
        setUserInfo(userData);
    };

    const handleLogout = () => {
        localStorage.removeItem('authToken');
        localStorage.removeItem('userInfo'); // 清除用户信息
        setIsAuthenticated(false);
        setUserInfo(null);
    };

    return (
        <MessageProvider>
            <Router>
                <Routes>
                    <Route
                        path="/welcome"
                        element={<WelcomePage />}
                    />
                    <Route
                        path="/login"
                        element={!isAuthenticated ?
                            <LoginPage
                                onLogin={handleLogin}
                            /> :
                            <Navigate to="/" replace />
                        }
                    />
                    <Route
                        path="/*"
                        element={isAuthenticated ?
                            <MainAppLayout userInfo={userInfo} onLogout={handleLogout} /> :
                            <Navigate to="/welcome" replace />
                        }
                    />
                    <Route
                        path="/user/profile"
                        element={isAuthenticated ?
                            <UserProfile  /> :
                            <Navigate to="/login" replace />
                        }
                    />
                </Routes>
            </Router>
        </MessageProvider>
    );
}

// 用户下拉菜单组件
const UserDropdown = ({ userInfo, onLogout }) => {
    return (
        <div className="user-dropdown">
            <div className="user-avatar">
                {userInfo.avatar_url ? (
                    <img src={userInfo.avatar_url} alt="avatar" />
                ) : (
                    <div className="avatar-placeholder">
                        {userInfo.username?.charAt(0).toUpperCase() || 'U'}
                    </div>
                )}
            </div>
            <div className="dropdown-menu">
                <div className="menu-item">
                    <a href="/user/profile">个人资料</a>
                </div>
                <div className="menu-item" onClick={onLogout}>
                    退出登录
                </div>
            </div>
        </div>
    );
};

const MainAppLayout = ({ userInfo, onLogout }) => {
    return (
        <Layout className="app-layout">
            <Header className="app-header">
                <img src="/logo-header.png" alt="Goal Manager" className="header-logo" />
                <div className="user-actions">
                    {userInfo && (
                        <UserDropdown userInfo={userInfo} onLogout={onLogout} />
                    )}
                </div>
            </Header>
            <Content className="app-content">
                <Tabs defaultActiveKey="daily" size="large" className="main-tabs">
                    <TabPane tab="年度目标" key="yearly">
                        <YearlySection />
                    </TabPane>
                    <TabPane tab="月度目标" key="monthly">
                        <MonthlySection />
                    </TabPane>
                    <TabPane tab="周度目标" key="weekly">
                        <WeeklySection />
                    </TabPane>
                    <TabPane tab="当日目标" key="daily">
                        <DailySection />
                    </TabPane>
                </Tabs>
            </Content>
        </Layout>
    );
};

export default App;
