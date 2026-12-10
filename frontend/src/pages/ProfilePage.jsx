
import React from 'react';
import { Link, Navigate } from 'react-router-dom';

export default function ProfilePage() {
  let user = null;

  try {
    user = JSON.parse(sessionStorage.getItem('user') || 'null');
  } catch (error) {
    user = null;
  }

  // Nếu chưa đăng nhập, chuyển về trang đăng nhập
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const fullName =
    user.full_name ||
    user.name ||
    'Chưa cập nhật';

  const email = user.email || 'Chưa cập nhật';

  const roles = Array.isArray(user.roles)
    ? user.roles.join(', ')
    : user.role || 'Student';

  const accountStatus = user.account_status || 'Chưa xác định';

  const avatarLetter = fullName.charAt(0).toUpperCase();

  return (
    <div className="profile-page">

      {/* Phần giới thiệu */}
      <section className="profile-header">
        <span className="section-eyebrow">
          TÀI KHOẢN CỦA BẠN
        </span>

        <h1>Hồ sơ cá nhân</h1>

        <p>
          Quản lý thông tin và theo dõi tài khoản Alumni Connect.
        </p>
      </section>

      {/* Nội dung hồ sơ */}
      <section className="profile-container">

        {/* Thẻ thông tin người dùng */}
        <div className="profile-card">

          <div className="profile-avatar">
            {avatarLetter}
          </div>

          <h2>{fullName}</h2>

          <p>{email}</p>

          <span className="profile-role">
            {roles}
          </span>

        </div>

        {/* Chi tiết tài khoản */}
        <div className="profile-information">

          <h2>Thông tin tài khoản</h2>

          <div className="profile-info-row">
            <span>Họ và tên</span>
            <strong>{fullName}</strong>
          </div>

          <div className="profile-info-row">
            <span>Địa chỉ email</span>
            <strong>{email}</strong>
          </div>

          <div className="profile-info-row">
            <span>Vai trò</span>
            <strong>{roles}</strong>
          </div>

          <div className="profile-info-row">
            <span>Trạng thái tài khoản</span>
            <strong>{accountStatus}</strong>
          </div>

          <div className="profile-info-note">
            <span>💡</span>

            <p>
              Thông tin được hiển thị dựa trên dữ liệu tài khoản
              hiện đang lưu trong trình duyệt. Những thông tin
              chưa được cung cấp sẽ hiển thị là Chưa cập nhật.
            </p>
          </div>

          {/* Điều hướng */}
          <div className="profile-actions">

            <Link
              to="/alumni"
              className="secondary-button"
            >
              Khám phá cựu sinh viên
            </Link>

            <Link
              to="/jobs"
              className="primary-button"
            >
              Khám phá việc làm
            </Link>

          </div>

        </div>

      </section>
    </div>
  );
}
