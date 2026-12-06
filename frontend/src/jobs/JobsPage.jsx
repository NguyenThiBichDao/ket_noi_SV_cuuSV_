
import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

import jobService from '../services/jobService';

export default function JobsPage() {
  const [jobs, setJobs] = useState([]);
  const [keyword, setKeyword] = useState('');
  const [jobType, setJobType] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await jobService.getJobs();

      // Backend trả về { data: [...], pagination: {...} }.
      const jobList = Array.isArray(response)
        ? response
        : Array.isArray(response?.data)
          ? response.data
          : [];

      setJobs(jobList);
    } catch (err) {
      console.error('Lỗi tải danh sách việc làm:', err);
      setError(
        err.response?.data?.message ||
        'Không thể tải danh sách việc làm. Vui lòng thử lại.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const filteredJobs = useMemo(() => {
    const normalizedKeyword = keyword.trim().toLowerCase();

    return jobs.filter((job) => {
      const matchesKeyword =
        !normalizedKeyword ||
        [
          job.title,
          job.position,
          job.location,
          job.description
        ]
          .filter(Boolean)
          .some((value) =>
            value.toLowerCase().includes(normalizedKeyword)
          );

      const matchesType =
        !jobType || job.job_type === jobType;

      return matchesKeyword && matchesType;
    });
  }, [jobs, keyword, jobType]);

  const formatDate = (date) => {
    if (!date) return 'Chưa cập nhật';

    return new Date(date).toLocaleDateString('vi-VN');
  };

  const formatJobType = (type) => {
    const labels = {
      Internship: 'Thực tập',
      'Full-time': 'Toàn thời gian',
      'Part-time': 'Bán thời gian'
    };

    return labels[type] || type || 'Chưa phân loại';
  };

  return (
    <div className="jobs-page">
      <section className="jobs-page-header">
        <div>
          <span className="section-eyebrow">
            CƠ HỘI NGHỀ NGHIỆP
          </span>

          <h1>Khám phá cơ hội việc làm</h1>

          <p>
            Tìm kiếm cơ hội thực tập và việc làm từ cộng đồng
            cựu sinh viên và các nhà tuyển dụng.
          </p>
        </div>
      </section>

      <section className="jobs-search-section">
        <div className="jobs-search-input">
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Tìm theo vị trí, kỹ năng hoặc địa điểm..."
          />
        </div>

        <select
          value={jobType}
          onChange={(e) => setJobType(e.target.value)}
        >
          <option value="">Tất cả hình thức</option>
          <option value="Internship">Thực tập</option>
          <option value="Full-time">Toàn thời gian</option>
          <option value="Part-time">Bán thời gian</option>
        </select>
      </section>

      <section className="jobs-list-section">
        <div className="jobs-list-heading">
          <div>
            <h2>Tin tuyển dụng</h2>
            <p>
              {filteredJobs.length} cơ hội đang được hiển thị
            </p>
          </div>
        </div>

        {loading && (
          <div className="jobs-state">
            Đang tải danh sách tin tuyển dụng...
          </div>
        )}

        {!loading && error && (
          <div className="jobs-state jobs-error">
            <p>{error}</p>
            <button type="button" onClick={fetchJobs}>
              Thử tải lại
            </button>
          </div>
        )}

        {!loading && !error && filteredJobs.length === 0 && (
          <div className="jobs-empty-state">
            <div className="jobs-empty-icon">💼</div>
            <h3>
              {jobs.length === 0
                ? 'Chưa có tin tuyển dụng nào'
                : 'Không tìm thấy công việc phù hợp'}
            </h3>
            <p>
              {jobs.length === 0
                ? 'Các cơ hội việc làm mới sẽ xuất hiện tại đây khi có người đăng tuyển.'
                : 'Bạn hãy thử thay đổi từ khóa hoặc hình thức công việc.'}
            </p>
          </div>
        )}

        {!loading && !error && filteredJobs.length > 0 && (
          <div className="jobs-list">
            {filteredJobs.map((job) => (
              <article className="job-card" key={job._id}>
                <div className="job-card-main">
                  <div className="job-card-content">
                    <span className="job-type-badge">
                      {formatJobType(job.job_type)}
                    </span>

                    <h3>{job.title}</h3>

                    <h4>{job.position}</h4>

                    <div className="job-card-meta">
                      <span>📍 {job.location}</span>
                      <span>
                        📅 Hạn nộp: {formatDate(job.deadline)}
                      </span>
                    </div>

                    {job.description && (
                      <p className="job-card-description">
                        {job.description.length > 220
                          ? `${job.description.slice(0, 220)}...`
                          : job.description}
                      </p>
                    )}
                  </div>

                  <div className="job-card-action">
                    <Link to={`/jobs/${job._id}`}>
                      Xem chi tiết →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
