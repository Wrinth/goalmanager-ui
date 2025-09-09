import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Card, Row, Col, Typography, Space } from 'antd';
import {
    RocketOutlined,
    BarChartOutlined,
    TeamOutlined,
    BookOutlined,
    DollarOutlined,
    HeartOutlined,
    CalendarOutlined
} from '@ant-design/icons';
import './style.css';

const { Title, Paragraph, Text } = Typography;

const WelcomePage = () => {
    const navigate = useNavigate();

    // 检查登录状态，已登录用户直接跳转
    useEffect(() => {
        const isAuthenticated = !!localStorage.getItem('authToken');
        if (isAuthenticated) {
            navigate('/');
        }
    }, [navigate]);

    const handleGetStarted = () => {
        navigate('/login');
    };

    // 目标类别数据
    const categories = [
        {
            key: 'career',
            icon: <BarChartOutlined />,
            title: '职业发展',
            examples: [
                '获得 x 次晋升 (次)',
                '完成 x 个项目 (个)',
                '薪资增长 x% (百分比)'
            ]
        },
        {
            key: 'finance',
            icon: <DollarOutlined />,
            title: '财务目标',
            examples: [
                '存款达到 x 万 (万元)',
                '年收入达到 x 万 (万元)',
                '投资收益达到 x% (百分比)'
            ]
        },
        {
            key: 'learning',
            icon: <BookOutlined />,
            title: '学习成长',
            examples: [
                '深度阅读 x 本书 (本)',
                '完成 x 门在线课程 (门)',
                '学习 x 项新技能 (项)'
            ]
        },
        {
            key: 'health',
            icon: <HeartOutlined />,
            title: '健康管理',
            examples: [
                '每周运动 x 次 (次/周)',
                '减重 x 公斤 (公斤)',
                '跑步累计 x 公里 (公里)'
            ]
        },
        {
            key: 'relationship',
            icon: <TeamOutlined />,
            title: '人际关系',
            examples: [
                '认识 x 位新朋友 (位)',
                '组织 x 次家庭聚会 (次)',
                '与 x 位重要的人深度交流 (位)'
            ]
        }
    ];

    return (
        <div className="welcome-container">
            {/* 顶部横幅 */}
            <section className="welcome-hero">
                <div className="hero-content">
                    {/*<RocketOutlined className="hero-icon" />*/}
                    <img src="/logo-body.png" alt="Goal Manager Logo" className="hero-logo" />
                    <Title level={1} className="hero-title">
                        欢迎来到 Goal Manager
                    </Title>
                    <Title level={3} type="secondary" className="hero-subtitle">
                        助你掌控人生，实现非凡！
                    </Title>
                    <Paragraph className="hero-description">
                        在快节奏的生活中，我们帮助你清晰规划，有效执行，
                        最终达成每一个珍视的目标。从年度愿景到每日任务，
                        让我们一同将梦想变为现实。
                    </Paragraph>
                    <Button
                        type="primary"
                        size="large"
                        icon={<CalendarOutlined />}
                        onClick={handleGetStarted}
                        className="cta-button"
                    >
                        立即开始规划
                    </Button>
                </div>
            </section>

            {/* 为什么需要规划 */}
            <section className="welcome-section">
                <Title level={2} className="section-title">
                    为什么人生需要规划？
                </Title>
                <Paragraph className="section-description">
                    人生就像一场航行，没有航海图，你可能随波逐流，最终偏离航道。
                    规划，就是你的航海图和指南针：
                </Paragraph>
                <div className="feature-section">
                    <Row gutter={[24, 24]} className="benefits-grid">
                        <Col xs={24} sm={12} md={8}>
                            <Card className="benefit-card">
                                <div className="benefit-icon">🧭</div>
                                <Title level={4}>指明方向</Title>
                                <Paragraph>帮助你明确内心的渴望，确定真正重要的目标</Paragraph>
                            </Card>
                        </Col>
                        <Col xs={24} sm={12} md={8}>
                            <Card className="benefit-card">
                                <div className="benefit-icon">🚀</div>
                                <Title level={4}>增强动力</Title>
                                <Paragraph>清晰的目标能激发内在动力，保持韧性</Paragraph>
                            </Card>
                        </Col>
                        <Col xs={24} sm={12} md={8}>
                            <Card className="benefit-card">
                                <div className="benefit-icon">⚡</div>
                                <Title level={4}>提高效率</Title>
                                <Paragraph>将大目标分解为小步骤，让行动更具针对性</Paragraph>
                            </Card>
                        </Col>
                        <Col xs={24} sm={12} md={8}>
                            <Card className="benefit-card">
                                <div className="benefit-icon">🔄</div>
                                <Title level={4}>应对变化</Title>
                                <Paragraph>提供灵活框架，让你能调整策略应对变化</Paragraph>
                            </Card>
                        </Col>
                        <Col xs={24} sm={12} md={8}>
                            <Card className="benefit-card">
                                <div className="benefit-icon">👑</div>
                                <Title level={4}>掌控人生</Title>
                                <Paragraph>成为自己人生的主宰者，而不是被动的旁观者</Paragraph>
                            </Card>
                        </Col>
                    </Row>
                </div>
            </section>

            {/* 功能特点 */}
            <section className="welcome-section">
                <Title level={2} className="section-title">
                    Goal Manager 如何助力你实现目标？
                </Title>

                {/* 多维度目标管理 */}
                <div className="feature-section">
                    <Title level={3}>多维度目标管理</Title>
                    <Paragraph>
                        我们为你精心划分了五大核心目标类别，覆盖你人生的方方面面：
                    </Paragraph>

                    <Row gutter={[24, 24]} className="categories-grid">
                        {categories.map(category => (
                            <Col xs={24} sm={12} lg={8} key={category.key}>
                                <Card className="category-card">
                                    <div className="category-header">
                                        <span className="category-icon">{category.icon}</span>
                                        <Title level={4}>{category.title}</Title>
                                    </div>
                                    <ul className="examples-list">
                                        {category.examples.map((example, index) => (
                                            <li key={index}>{example}</li>
                                        ))}
                                    </ul>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </div>

                {/* 可量化目标示例 */}
                <div className="feature-section">
                    <Title level={3}>清晰可量化的目标描述 + 行动指南</Title>
                    <Paragraph>
                        我们鼓励你设定可量化的目标，因为只有量化，你的进步才能被清晰追踪：
                    </Paragraph>

                    <Card className="example-card">
                        <Title level={4}>📚 学习成长示例：深度阅读 12 本书</Title>
                        <Text strong>行动方式：</Text>
                        <ul>
                            <li>每月阅读 1 本书</li>
                            <li>每周抽出 3 小时阅读</li>
                            <li>每读完一本撰写阅读笔记</li>
                        </ul>
                    </Card>
                </div>
            </section>

            {/* 行动号召 */}
            <section className="welcome-cta">
                <Card className="cta-card">
                    <Title level={2}>现在就开始你的规划之旅吧！</Title>
                    <Paragraph>
                        注册并登录 Goal Manager，让我们一起，将你的梦想变为现实。
                    </Paragraph>
                    <Button
                        type="primary"
                        size="large"
                        onClick={handleGetStarted}
                        className="cta-button-bottom"
                    >
                        [ 立即注册/登录 ]
                    </Button>
                </Card>
            </section>
        </div>
    );
};

export default WelcomePage;