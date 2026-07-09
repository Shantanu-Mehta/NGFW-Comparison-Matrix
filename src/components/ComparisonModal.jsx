import React from 'react';
import { X } from 'lucide-react';
import { displayCompanyName, formatConditionsText } from '../utils/helpers';

export default function ComparisonModal({ comparedItems, comparisonKeys, onClose }) {
  return (
    <div className="comparison-modal-overlay" onClick={onClose}>
      <div className="comparison-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Spec Comparison Matrix</h2>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>
        
        <div className="modal-body">
          <table className="comparison-table">
            <thead>
              <tr>
                <th>Feature / Specification</th>
                {comparedItems.map(item => (
                  <th key={item.Product} style={{ minWidth: '180px', fontSize: '1.1rem', color: 'var(--accent-blue)' }}>
                    {item.Product}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {/* Company/Brand */}
              <tr>
                <td style={{ fontWeight: '600' }}>Brand</td>
                {comparedItems.map(item => (
                  <td key={item.Product} style={{ color: 'var(--accent-blue)', fontWeight: '600' }}>
                    {displayCompanyName(item['So No']) || 'N/A'}
                  </td>
                ))}
              </tr>

              {/* Deployment Category */}
              <tr>
                <td style={{ fontWeight: '600' }}>Deployment Category</td>
                {comparedItems.map(item => (
                  <td key={item.Product} style={{ color: 'var(--accent-teal)', fontWeight: '600' }}>
                    {item['Standard Deployment Category'] || 'N/A'}
                  </td>
                ))}
              </tr>

              {/* All other dynamic keys */}
              {comparisonKeys.map(key => (
                <tr key={key}>
                  <td style={{ color: 'var(--text-secondary)', fontWeight: '500' }}>{key}</td>
                  {comparedItems.map(item => {
                    const val = item[key];
                    const isConditions = key.toLowerCase() === 'conditions';
                    return (
                      <td key={item.Product} style={{ 
                        fontFamily: isConditions ? 'inherit' : 'monospace', 
                        fontSize: '0.9rem',
                        whiteSpace: isConditions ? 'normal' : 'nowrap',
                        textAlign: 'left'
                      }}>
                        {val === "" || val === undefined || String(val).toLowerCase() === 'nil' ? (
                          <span style={{ color: 'var(--text-muted)' }}>—</span>
                        ) : isConditions ? (
                          <div style={{ maxWidth: '380px', minWidth: '280px', whiteSpace: 'normal', padding: '0.25rem 0' }}>
                            {formatConditionsText(val)}
                          </div>
                        ) : (
                          String(val)
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
