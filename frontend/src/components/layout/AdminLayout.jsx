
import React, { useState } from 'react';
import {
  NavLink,
  Outlet,
  useNavigate,
  useLocation
} from 'react-router-dom';

import useAuth from '../../hooks/useAuth';


export default function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Lấy thông tin tài khoản từ AuthContext
  const { user, logout } = useAuth();

  

  const menuItems = [
    {
      title: 'Tổng quan',
      path: '/admin',
      icon: '▦',
      end: true
    },
    {
      title: 'Quản lý người dùng',
      path: '/admin/users',
      icon: '♙'
    },
    {
      title: 'Xác minh cựu sinh viên',
      path: '/admin/alumni',
      icon: '🎓'
    },
    {
      title: 'Quản lý việc làm',
      path: '/admin/jobs',
      icon: '▣'
    },
    {
      title: 'Duyệt bài viết cộng đồng',
      path: '/admin/posts',
      icon: '✎'
    },
    {
      title: 'Xác minh nhà tuyển dụng',
      path: '/admin/recruiters',
      icon: '▤'
    },
    {
      title: 'Quản lý báo cáo',
      path: '/admin/reports',
      icon: '⚑'
    },
    {
      title: 'Dữ liệu cựu sinh viên',
      path: '/admin/alumni-data',
      icon: '▧'
    }
  ];

  const currentMenu = menuItems.find((item) =>
    item.end
      ? location.pathname === item.path
      : location.pathname.startsWith(item.path)
  );

  const pageTitle = currentMenu?.title || 'Quản trị hệ thống';

  const handleLogout = () => {
  logout();
  navigate('/login', { replace: true });
};

  const handleNavigate = () => {
    setSidebarOpen(false);
  };

  return (
    <div className="admin-layout">
      <style>{`
        * {
          box-sizing: border-box;
        }

        .admin-layout {
          display: flex;
          min-height: 100vh;
          background: #f6f7fb;
          color: #25243a;
          font-family: Inter, Arial, sans-serif;
        }

        .admin-sidebar {
          width: 260px;
          background: #211b3d;
          color: #fff;
          display: flex;
          flex-direction: column;
          flex-shrink: 0;
          min-height: 100vh;
          transition: transform 0.25s ease;
          z-index: 1000;
        }

        .admin-brand {
          height: 78px;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 0 22px;
          border-bottom: 1px solid rgba(255,255,255,0.1);
        }

        .admin-brand-icon {
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          background: #7058dc;
          font-size: 21px;
        }

        .admin-brand-name {
          font-size: 17px;
          font-weight: 750;
          letter-spacing: -0.4px;
        }

        .admin-brand-subtitle {
          font-size: 11px;
          color: #bdb5dc;
          margin-top: 4px;
        }

        .admin-menu-label {
          padding: 25px 22px 12px;
          color: #aaa2c6;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1.3px;
        }

        .admin-menu {
          padding: 0 12px;
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .admin-menu-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 14px;
          border-radius: 9px;
          color: #c9c3df;
          text-decoration: none;
          font-size: 13px;
          font-weight: 500;
          transition: all 0.2s ease;
        }

        .admin-menu-item:hover {
          background: rgba(255,255,255,0.09);
          color: #fff;
        }

        .admin-menu-item.active {
          background: #7058dc;
          color: #fff;
          box-shadow: 0 5px 15px rgba(112,88,220,0.25);
        }

        .admin-menu-icon {
          width: 22px;
          text-align: center;
          font-size: 17px;
        }

        .admin-sidebar-bottom {
          margin-top: auto;
          padding: 16px;
          border-top: 1px solid rgba(255,255,255,0.1);
        }

        .admin-account {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 4px 16px;
        }

        .admin-avatar {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #7058dc;
          font-weight: 700;
          color: white;
        }

        .admin-account-name {
          font-size: 13px;
          font-weight: 650;
        }

        .admin-account-role {
          font-size: 11px;
          color: #bdb5dc;
          margin-top: 4px;
        }

        .admin-logout {
          width: 100%;
          border: 1px solid rgba(255,255,255,0.16);
          border-radius: 8px;
          padding: 11px;
          background: transparent;
          color: #e1dced;
          cursor: pointer;
          font-size: 13px;
          text-align: left;
        }

        .admin-logout:hover {
          background: rgba(255,255,255,0.1);
        }

        .admin-main {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
        }

        .admin-topbar {
          height: 78px;
          padding: 0 30px;
          background: #fff;
          border-bottom: 1px solid #ececf2;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
        }

        .admin-topbar-title {
          font-size: 18px;
          font-weight: 700;
          color: #29263d;
        }

        .admin-topbar-subtitle {
          margin-top: 4px;
          font-size: 12px;
          color: #9291a2;
        }

        .admin-topbar-right {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #686579;
          font-size: 13px;
        }

        .admin-status {
          display: flex;
          align-items: center;
          gap: 7px;
          background: #edf9f1;
          color: #23834c;
          padding: 8px 12px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 650;
        }

        .admin-status-dot {
          width: 7px;
          height: 7px;
          background: #2ca65d;
          border-radius: 50%;
        }

        .admin-content {
          flex: 1;
          padding: 28px 30px;
          width: 100%;
          max-width: 1600px;
          margin: 0 auto;
        }

        .admin-mobile-toggle {
          display: none;
          border: none;
          background: transparent;
          font-size: 24px;
          cursor: pointer;
          color: #29263d;
        }

        .admin-overlay {
          display: none;
        }

        @media (max-width: 900px) {
          .admin-sidebar {
            position: fixed;
            top: 0;
            bottom: 0;
            left: 0;
            transform: translateX(-100%);
          }

          .admin-sidebar.open {
            transform: translateX(0);
          }

          .admin-mobile-toggle {
            display: block;
          }

          .admin-overlay.visible {
            display: block;
            position: fixed;
            inset: 0;
            background: rgba(0,0,0,0.4);
            z-index: 999;
          }

          .admin-topbar {
            padding: 0 18px;
          }

          .admin-content {
            padding: 20px 16px;
          }
        }

        @media (max-width: 480px) {
          .admin-topbar-title {
            font-size: 15px;
          }

          .admin-status {
            padding: 7px;
            font-size: 10px;
          }

          .admin-topbar-subtitle {
            display: none;
          }
        }
      `}</style>

      {/* Lớp phủ trên thiết bị di động */}
      <div
        className={`admin-overlay ${sidebarOpen ? 'visible' : ''}`}
        onClick={() => setSidebarOpen(false)}
      />

      {/* Sidebar */}
      <aside
        className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}
      >
        <div className="admin-brand">
          <div className="admin-brand-icon">🎓</div>

          <div>
            <div className="admin-brand-name">
              Alumni Connect
            </div>
            <div className="admin-brand-subtitle">
              Hệ thống quản trị
            </div>
          </div>
        </div>

        <div className="admin-menu-label">
          MENU QUẢN TRỊ
        </div>

        <nav className="admin-menu">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              onClick={handleNavigate}
              className={({ isActive }) =>
                `admin-menu-item ${isActive ? 'active' : ''}`
              }
            >
              <span className="admin-menu-icon">
                {item.icon}
              </span>

              <span>{item.title}</span>
            </NavLink>
          ))}
        </nav>

        <div className="admin-sidebar-bottom">
          <div className="admin-account">
            <div className="admin-avatar">
              {(user.full_name || 'A').charAt(0).toUpperCase()}
            </div>

            <div>
              <div className="admin-account-name">
                {user.full_name || 'Quản trị viên'}
              </div>

              <div className="admin-account-role">
                Quản trị viên hệ thống
              </div>
            </div>
          </div>

          <button
            type="button"
            className="admin-logout"
            onClick={handleLogout}
          >
            ↪ &nbsp; Đăng xuất
          </button>
        </div>
      </aside>

      {/* Nội dung chính */}
      <main className="admin-main">
        <header className="admin-topbar">
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 13
          }}>
            <button
              type="button"
              className="admin-mobile-toggle"
              onClick={() => setSidebarOpen(true)}
              aria-label="Mở menu quản trị"
            >
              ☰
            </button>

            <div>
              <div className="admin-topbar-title">
                {pageTitle}
              </div>

              <div className="admin-topbar-subtitle">
                Chào mừng bạn đến với hệ thống quản trị Alumni Connect
              </div>
            </div>
          </div>

          <div className="admin-topbar-right">
            <div className="admin-status">
              <span className="admin-status-dot" />
              Đang hoạt động
            </div>
          </div>
        </header>

        <section className="admin-content">
          <Outlet />
        </section>
      </main>
    </div>
  );
}
