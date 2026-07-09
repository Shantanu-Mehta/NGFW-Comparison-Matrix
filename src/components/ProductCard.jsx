import React from 'react';
import { displayCompanyName } from '../utils/helpers';

export default function ProductCard({ item, isChecked, onCompareToggle, selectedCompany }) {
  const isBranch = String(item['Standard Deployment Category']).toLowerCase().includes('branch');
  const isDatacenter = String(item['Standard Deployment Category']).toLowerCase().includes('data center') || 
                       String(item['Standard Deployment Category']).toLowerCase().includes('carrier') ||
                       String(item['Standard Deployment Category']).toLowerCase().includes('service provider');

  let tagClass = 'tag-enterprise';
  if (isBranch) tagClass = 'tag-branch';
  else if (isDatacenter) tagClass = 'tag-datacenter';

  return (
    <div className="product-card" key={item.Product}>
      <div className="card-header" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem' }}>
        <span className={`card-deployment-tag ${tagClass}`} style={{ whiteSpace: 'nowrap' }}>
          {item['Standard Deployment Category'] || 'Firewall'}
        </span>
        {selectedCompany === 'all' && (
          <span className="card-deployment-tag" style={{ background: 'rgba(14, 165, 233, 0.15)', color: 'var(--accent-blue)', whiteSpace: 'nowrap' }}>
            {displayCompanyName(item['So No'])}
          </span>
        )}
        
        <label className="card-compare-checkbox" style={{ marginLeft: 'auto' }}>
          <input 
            type="checkbox"
            className="filter-checkbox"
            checked={isChecked}
            onChange={() => onCompareToggle(item)}
          />
          <span>Compare</span>
        </label>
      </div>

      <h3 className="card-title" style={{ marginTop: '0.75rem' }}>{item.Product}</h3>

      <div className="card-specs">
        <div className="spec-row">
          <span className="spec-name">Firewall Throughput</span>
          <span className="spec-value">{item['Firewall Throughput'] || 'N/A'}</span>
        </div>
        <div className="spec-row">
          <span className="spec-name">Threat Protection</span>
          <span className="spec-value">{item['Threat Protection'] || 'N/A'}</span>
        </div>
        <div className="spec-row">
          <span className="spec-name">IPsec VPN</span>
          <span className="spec-value">{item['IPsec VPN Throughput'] || 'N/A'}</span>
        </div>
        <div className="spec-row">
          <span className="spec-name">Concurrent Sessions</span>
          <span className="spec-value">{item['Concurrent Sessions'] || 'N/A'}</span>
        </div>
        <div className="spec-row">
          <span className="spec-name">Interfaces</span>
          <span className="spec-value" style={{ fontSize: '0.75rem', maxWidth: '150px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={item.Interfaces}>
            {item.Interfaces || 'N/A'}
          </span>
        </div>
      </div>

      <div className="card-footer">
        <span className="card-footer-item">Form: {item['Form Factor'] || 'N/A'}</span>
        <span className="card-footer-item" style={{ maxWidth: '140px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={item['Local Storage']}>
          Storage: {item['Local Storage'] || 'N/A'}
        </span>
      </div>
    </div>
  );
}
