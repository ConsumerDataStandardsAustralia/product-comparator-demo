import React from 'react';
import './DecommissionBanner.css';
import notice from './Notice.svg'

export default function DecommissionBanner() {
  return (
    <div className="app-banner" role="region" aria-label="Application decommissioning notice">
        <img src={notice} alt="notice icon" aria-hidden="true" width="20" height="20"/>
        <span>
            <strong>Notice:</strong> This application is scheduled to be decommissioned on <strong>21 December 2026</strong>.
            <span aria-hidden="true"> | </span>
            <a href="https://dsb.gov.au/news-and-announcements/notice-product-comparator-demo-decommissioning">Learn more</a>
        </span>
    </div>
  );
};
