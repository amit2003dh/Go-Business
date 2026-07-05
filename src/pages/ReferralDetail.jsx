import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Cookies from 'js-cookie';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const ReferralDetail = () => {
  const { id } = useParams();
  const [referral, setReferral] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const token = Cookies.get('jwt_token');

  useEffect(() => {
    const fetchReferralDetail = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/referrals?id=${id}`, {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });

        const responseJson = await response.json();

        if (response.ok) {
          const rootData = responseJson.data || responseJson;
          let found = null;

          if (rootData && String(rootData.id) === String(id)) {
            found = rootData;
          } 
          else if (rootData?.referral && String(rootData.referral.id) === String(id)) {
            found = rootData.referral;
          } 
          else if (rootData?.referrals && Array.isArray(rootData.referrals)) {
            found = rootData.referrals.find((item) => String(item.id) === String(id));
          }

          if (found) {
            setReferral(found);
          } else {
            setError('Referral not found');
          }
        } else {
          setError('Referral not found');
        }
      } catch (err) {
        setError('Referral not found');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchReferralDetail();
    }
  }, [id, token]);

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

  if (loading) {
    return (
      <div className="dashboard-layout">
        <Navbar />
        <main className="dashboard-main loading-container">
          <div className="loading-state">Loading referral details...</div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !referral) {
    return (
      <div className="dashboard-layout">
        <Navbar />
        <main className="dashboard-main error-container">
          <div className="not-found-card">
            <h1>Referral not found</h1>
            <p>The referral you are looking for does not exist or has been removed.</p>
            <Link to="/" className="btn-back">
              ← Back to dashboard
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="dashboard-layout">
      <Navbar />

      <main className="dashboard-main detail-container">
        <div className="back-nav">
          <Link to="/" className="link-back-dashboard">
            ← Back to dashboard
          </Link>
        </div>

        <header className="detail-header">
          <h1 className="detail-title">Referral Details</h1>
          <p className="detail-subtitle">Full information for this referral partner.</p>
        </header>

        <div className="detail-card">
          <div className="detail-card-header">
            <h2 className="partner-name">{referral.name}</h2>
            <span className="service-badge">{referral.serviceName}</span>
          </div>

          <div className="detail-card-body">
            <dl className="definition-list">
              <div className="def-row">
                <dt>REFERRAL ID</dt>
                <dd>{referral.id}</dd>
              </div>

              <div className="def-row">
                <dt>NAME</dt>
                <dd>{referral.name}</dd>
              </div>

              <div className="def-row">
                <dt>SERVICE NAME</dt>
                <dd>{referral.serviceName}</dd>
              </div>

              <div className="def-row">
                <dt>DATE</dt>
                <dd>{formatDate(referral.date)}</dd>
              </div>

              <div className="def-row">
                <dt>PROFIT</dt>
                <dd className="detail-profit-val">{formatCurrency(referral.profit)}</dd>
              </div>
            </dl>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ReferralDetail;
