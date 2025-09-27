'use client'
import { Layout } from 'antd';

const AdminFooter = () => {
    const { Footer } = Layout;

    return (
        <>
            <Footer style={{ textAlign: 'center' }}>
                Thanh ©{new Date().getFullYear()} Created by Thanh
            </Footer>
        </>
    )
}

export default AdminFooter;