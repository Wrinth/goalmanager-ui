import React, { useState } from 'react';
import { Form, Input, Button, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import './style.css';

const LoginPage = ({ onLogin }) => {
    const [isRegistering, setIsRegistering] = useState(false);

    const onFinish = (values) => {
        // 实际项目中这里调用API，現在先模拟用户数据
        const userData = {
            id: 1001,
            user_id: 'user_' + Math.floor(Math.random() * 1000),
            username: values.username || values.email.split('@')[0],
            email: values.email,
            password_hash: '', // 实际项目中不返回密码
            avatar_url: null,
            status: 'active',
            last_login_at: new Date().toISOString(),
            created_at: '2023-01-01T00:00:00Z',
            updated_at: new Date().toISOString()
        };
        message.success(`${isRegistering ? '注册' : '登录'}成功!`);
        onLogin(userData); // 认证成功后回调
    };

    return (
        <div className="login-container">
            <Form
                name="login_form"
                initialValues={{ remember: true }}
                onFinish={onFinish}
                className="login-form"
            >
                <h2>{isRegistering ? '用户注册' : '用户登录'}</h2>

                {isRegistering && (
                    <Form.Item
                        name="username"
                        rules={[{ required: true, message: '请输入用户名!' }]}
                    >
                        <Input prefix={<UserOutlined />} placeholder="用户名" />
                    </Form.Item>
                )}

                <Form.Item
                    name="email"
                    rules={[
                        { required: true, message: '请输入邮箱!' },
                        { type: 'email', message: '邮箱格式不正确' }
                    ]}
                >
                    <Input prefix={<UserOutlined />} placeholder="邮箱" />
                </Form.Item>

                <Form.Item
                    name="password"
                    rules={[{ required: true, message: '请输入密码!' }]}
                >
                    <Input.Password prefix={<LockOutlined />} placeholder="密码" />
                </Form.Item>

                {isRegistering && (
                    <Form.Item
                        name="confirm"
                        dependencies={['password']}
                        rules={[
                            { required: true, message: '请确认密码!' },
                            ({ getFieldValue }) => ({
                                validator(_, value) {
                                    if (!value || getFieldValue('password') === value) {
                                        return Promise.resolve();
                                    }
                                    return Promise.reject(new Error('两次输入密码不一致!'));
                                },
                            }),
                        ]}
                    >
                        <Input.Password prefix={<LockOutlined />} placeholder="确认密码" />
                    </Form.Item>
                )}

                <Form.Item>
                    <Button type="primary" htmlType="submit" block>
                        {isRegistering ? '注册' : '登录'}
                    </Button>
                    <Button type="link" onClick={() => setIsRegistering(!isRegistering)}>
                        {isRegistering ? '已有账号? 去登录' : '没有账号? 立即注册'}
                    </Button>
                </Form.Item>
            </Form>
        </div>
    );
};

export default LoginPage;