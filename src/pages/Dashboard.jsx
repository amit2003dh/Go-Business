import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const getMetricIcon = (label) => {
  const normLabel = label.toLowerCase();
  if (normLabel.includes('balance')) {
    return {
      className: 'icon-balance',
      svg: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="1" x2="12" y2="23"></line>
          <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
        </svg>
      )
    };
  } else if (normLabel.includes('percentage')) {
    return {
      className: 'icon-percentage',
      svg: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="19" y1="5" x2="5" y2="19"></line>
          <circle cx="6.5" cy="6.5" r="2.5"></circle>
          <circle cx="17.5" cy="17.5" r="2.5"></circle>
        </svg>
      )
    };
  } else if (normLabel.includes('referral') && normLabel.includes('total')) {
    return {
      className: 'icon-referrals',
      svg: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
        </svg>
      )
    };
  } else if (normLabel.includes('discount') && normLabel.includes('amount')) {
    return {
      className: 'icon-discount-amt',
      svg: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 2h14"></path>
          <path d="M5 22h14"></path>
          <path d="M19 2v4c0 3.7-2.3 6.8-5.5 8.3 3.2 1.5 5.5 4.6 5.5 8.3v4"></path>
          <path d="M5 2v4c0 3.7 2.3 6.8 5.5 8.3-3.2 1.5-5.5 4.6-5.5 8.3v4"></path>
        </svg>
      )
    };
  } else if (normLabel.includes('commission') && normLabel.includes('amount')) {
    return {
      className: 'icon-commission-amt',
      svg: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="19" y1="5" x2="5" y2="19"></line>
          <circle cx="6.5" cy="6.5" r="2.5"></circle>
          <circle cx="17.5" cy="17.5" r="2.5"></circle>
        </svg>
      )
    };
  } else if (normLabel.includes('earning')) {
    return {
      className: 'icon-earning',
      svg: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="7"></circle>
          <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
        </svg>
      )
    };
  } else if (normLabel.includes('commission') && normLabel.includes('discount')) {
    return {
      className: 'icon-commission-disc',
      svg: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
          <circle cx="9" cy="7" r="4"></circle>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
        </svg>
      )
    };
  } else if (normLabel.includes('transfer')) {
    return {
      className: 'icon-transfer',
      svg: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="m16 3 4 4-4 4"></path>
          <path d="M20 7H4"></path>
          <path d="m8 21-4-4 4-4"></path>
          <path d="M4 17h16"></path>
        </svg>
      )
    };
  }
  return {
    className: 'icon-default',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
      </svg>
    )
  };
};

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [referrals, setReferrals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('desc');
  const [currentPage, setCurrentPage] = useState(1);

  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const navigate = useNavigate();
  const token = Cookies.get('jwt_token');

  const fetchDashboardData = async (query = '', sort = 'desc') => {
    setLoading(true);
    setError(null);
    try {
      const url = new URL('https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/referrals');
      if (query) {
        url.searchParams.append('search', query);
      }
      url.searchParams.append('sort', sort);

      const response = await fetch(url.toString(), {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      const responseJson = await response.json();

      if (response.ok) {
        const rootData = responseJson.data || responseJson;
        setData(rootData);
        setReferrals(rootData.referrals || []);
      } else {
        const statusText = responseJson.message || `Error ${response.status}`;
        setError(`${statusText} (Status: ${response.status})`);
      }
    } catch (err) {
      setError(`Failed to fetch data: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData(searchQuery, sortBy);
    setCurrentPage(1);
  }, [searchQuery, sortBy]);

  const handleCopy = async (text, type) => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === 'link') {
        setCopiedLink(true);
        setTimeout(() => setCopiedLink(false), 2000);
      } else {
        setCopiedCode(true);
        setTimeout(() => setCopiedCode(false), 2000);
      }
    } catch (err) {
      console.error('Failed to copy to clipboard', err);
    }
  };

  const metrics = data?.metrics || [];
  const serviceSummary = data?.serviceSummary || {};
  const referralShare = data?.referral || {};

  const itemsPerPage = 10;
  const totalEntries = referrals.length;
  const totalPages = Math.ceil(totalEntries / itemsPerPage) || 1;

  const activePage = Math.min(currentPage, totalPages);
  const startIndex = (activePage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalEntries);
  const currentReferrals = referrals.slice(startIndex, endIndex);

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    return dateStr.replace(/-/g, '/');
  };

  const formatCurrency = (val) => {
    const num = Number(val);
    if (isNaN(num)) return '$0';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(num);
  };

  const handleRowClick = (id) => {
    navigate(`/referral/${id}`);
  };

  return (
    <div className="dashboard-layout">
      <Navbar />
      
      <main className="dashboard-main">
        <header className="dashboard-header">
          <h1 className="main-heading">Referral Dashboard</h1>
          <p className="subtitle">Track your referrals, earnings, and partner activity in one place.</p>
        </header>

        {loading && <div className="loading-state">Loading dashboard data...</div>}

        {error && (
          <div className="error-state" role="alert">
            <span className="error-text">{error}</span>
          </div>
        )}

        {!loading && !error && (
          <>
            <section className="overview-section" role="region" aria-label="Overview metrics">
              <h2 className="section-title">Overview</h2>
              <div className="metrics-grid">
                {metrics.map((metric) => {
                  const iconInfo = getMetricIcon(metric.label);
                  return (
                    <div key={metric.id || metric.label} className="metric-card">
                      <div className={`metric-icon-box ${iconInfo.className}`}>
                        {iconInfo.svg}
                      </div>
                      <span className="metric-value">{metric.value}</span>
                      <span className="metric-label">{metric.label}</span>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="service-summary-section" aria-label="Service summary">
              <h2 className="section-title">Service summary</h2>
              <div className="service-summary-grid">
                <div className="summary-item-card">
                  <span className="summary-item-label">SERVICE</span>
                  <span className="summary-item-value service-name-link">{serviceSummary.service || '-'}</span>
                </div>
                <div className="summary-item-card">
                  <span className="summary-item-label">YOUR REFERRALS</span>
                  <span className="summary-item-value">{serviceSummary.yourReferrals || '0'}</span>
                </div>
                <div className="summary-item-card">
                  <span className="summary-item-label">ACTIVE REFERRALS</span>
                  <span className="summary-item-value">{serviceSummary.activeReferrals || '0'}</span>
                </div>
                <div className="summary-item-card">
                  <span className="summary-item-label">TOTAL REF. EARNINGS</span>
                  <span className="summary-item-value">{formatCurrency(serviceSummary.totalRefEarnings || 0)}</span>
                </div>
              </div>
            </section>

            <section className="share-referral-section" aria-label="Share referral">
              <h2 className="section-title">Refer friends and earn more</h2>
              <div className="share-card-grid">
                <div className="share-field">
                  <label htmlFor="referral-link">YOUR REFERRAL LINK</label>
                  <div className="share-input-group">
                    <input
                      id="referral-link"
                      type="text"
                      readOnly
                      value={referralShare.link || ''}
                    />
                    <button
                      type="button"
                      className="btn-copy-share"
                      onClick={() => handleCopy(referralShare.link || '', 'link')}
                    >
                      {copiedLink ? 'Copied!' : 'Copy'}
                    </button>
                  </div>
                </div>

                <div className="share-field">
                  <label htmlFor="referral-code">YOUR REFERRAL CODE</label>
                  <div className="share-input-group">
                    <input
                      id="referral-code"
                      type="text"
                      readOnly
                      value={referralShare.code || ''}
                    />
                    <button
                      type="button"
                      className="btn-copy-share"
                      onClick={() => handleCopy(referralShare.code || '', 'code')}
                    >
                      {copiedCode ? 'Copied!' : 'Copy'}
                    </button>
                  </div>
                </div>
              </div>
            </section>

            <section className="referrals-table-section">
              <div className="table-header-controls">
                <h2 className="section-title">All referrals</h2>
                
                <div className="controls-group">
                  <div className="search-box-wrapper">
                    <span className="search-label-text">Search</span>
                    <input
                      type="text"
                      placeholder="Name or service…"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      aria-label="Search referrals"
                    />
                  </div>

                  <div className="sort-box-wrapper">
                    <span className="sort-label-text">Sort by date</span>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                    >
                      <option value="desc">Newest first</option>
                      <option value="asc">Oldest first</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="table-responsive">
                <table className="referrals-table">
                  <thead>
                    <tr>
                      <th>NAME</th>
                      <th>SERVICE</th>
                      <th>DATE</th>
                      <th>PROFIT</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentReferrals.length === 0 ? (
                      <tr>
                        <td>No matching entries</td>
                        <td>No matching entries</td>
                        <td>No matching entries</td>
                        <td>No matching entries</td>
                      </tr>
                    ) : (
                      currentReferrals.map((referral) => (
                        <tr
                          key={referral.id}
                          className="table-row-clickable"
                          onClick={() => handleRowClick(referral.id)}
                        >
                          <td className="cell-name-dark">{referral.name}</td>
                          <td>{referral.serviceName}</td>
                          <td>{formatDate(referral.date)}</td>
                          <td className="cell-profit-blue">{formatCurrency(referral.profit)}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              <div className="table-pagination-footer">
                <span className="entries-summary">
                  Showing {totalEntries === 0 ? 0 : startIndex + 1}–{endIndex} of {totalEntries} entries
                </span>
                
                {totalPages > 1 && (
                  <nav className="pagination-nav" aria-label="Pagination">
                    <button
                      type="button"
                      className="pagination-btn-prevnext"
                      disabled={activePage === 1}
                      onClick={() => setCurrentPage(activePage - 1)}
                    >
                      Previous
                    </button>

                    {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pageNum) => (
                      <button
                        key={pageNum}
                        type="button"
                        className={`pagination-num-btn ${activePage === pageNum ? 'active' : ''}`}
                        onClick={() => setCurrentPage(pageNum)}
                      >
                        {pageNum}
                      </button>
                    ))}

                    <button
                      type="button"
                      className="pagination-btn-prevnext"
                      disabled={activePage === totalPages}
                      onClick={() => setCurrentPage(activePage + 1)}
                    >
                      Next
                    </button>
                  </nav>
                )}
              </div>
            </section>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
