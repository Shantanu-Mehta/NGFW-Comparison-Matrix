import React from 'react';

// Utility: Clean data keys and filter out empty rows
export const cleanData = (sheetData) => {
  if (!sheetData) return [];
  return sheetData
    .filter(item => item && item.Product && String(item.Product).trim() !== "")
    .map(item => {
      const cleaned = {};
      Object.keys(item).forEach(key => {
        if (!key.startsWith('__EMPTY')) {
          cleaned[key] = item[key];
        }
      });
      // Fix database error where "Power Supplies" has literal string "Power Supplies"
      if (cleaned['Power Supplies'] === 'Power Supplies') {
        cleaned['Power Supplies'] = 'Single Power Supply';
      }
      return cleaned;
    });
};

// Helper: Parse throughput strings to a numeric value in Mbps for range filtering
export const parseThroughputToMbps = (str) => {
  if (!str) return 0;
  const stringVal = String(str).toLowerCase().trim();
  
  // Check for Tbps first
  const tbpsMatch = stringVal.match(/([\d.]+)\s*tbps/i);
  if (tbpsMatch) {
    return parseFloat(tbpsMatch[1]) * 1000000;
  }
  
  // Find first number and unit pair e.g., "4/4/3.9 Gbps" -> matches 4 Gbps or "800 Mbps" -> matches 800 Mbps
  const match = stringVal.match(/([\d.]+)\s*(gbps|mbps|kbps)/i);
  if (!match) {
    const parsed = parseFloat(stringVal);
    return isNaN(parsed) ? 0 : parsed;
  }
  
  const val = parseFloat(match[1]);
  const unit = match[2];
  
  if (unit === 'gbps') return val * 1000;
  if (unit === 'kbps') return val / 1000;
  return val; // Mbps
};

// Helper: Parse session strings/numbers to a numeric value for session filtering
export const parseSessionsToNumeric = (val) => {
  if (!val) return 0;
  // Extract first part before 'or', '/', or '-' to avoid issues with compound values like "12M or 40M" or "2.75M/7.27M/16.2M"
  const s = String(val).toLowerCase().split(/or|\/|-/)[0].trim();
  if (s.includes('b')) {
    return parseFloat(s) * 1000000000;
  }
  if (s.includes('m')) {
    return parseFloat(s) * 1000000;
  }
  if (s.includes('k')) {
    return parseFloat(s) * 1000;
  }
  const parsed = parseInt(s.replace(/,/g, ''), 10);
  return isNaN(parsed) ? 0 : parsed;
};

// Helper: Parse local storage size to GB
export const parseStorageToGB = (str) => {
  if (!str) return 0;
  const s = String(str).toLowerCase().trim();
  if (s === 'n/a' || s === 'none' || s === 'nil' || s === '' || s.includes('no storage') || s.includes('not supported')) return 0;
  
  let val = 0;
  let multiplier = 1;
  
  // Detect redundancy multipliers (e.g., Dual, Quad, 2x, 4x)
  if (s.includes('dual') || s.includes('2x') || s.includes('2×')) multiplier = 2;
  if (s.includes('quad') || s.includes('4x') || s.includes('4×')) multiplier = 4;
  
  const tbMatch = s.match(/([\d.]+)\s*tb/i);
  if (tbMatch) {
    val = parseFloat(tbMatch[1]) * 1024;
  } else {
    const gbMatch = s.match(/([\d.]+)\s*gb/i);
    if (gbMatch) {
      val = parseFloat(gbMatch[1]);
    } else {
      const numMatch = s.match(/([\d.]+)/);
      if (numMatch) val = parseFloat(numMatch[1]);
    }
  }
  return val * multiplier;
};

// Helper: Classify session capacity count to range
export const getSessionRangeLabel = (val) => {
  if (val < 1000000) return 'entry'; // < 1M
  if (val >= 1000000 && val <= 10000000) return 'mid'; // 1M - 10M
  if (val > 10000000 && val <= 100000000) return 'high'; // 10M - 100M
  return 'hyperscale'; // > 100M
};

// Helper: Classify Firewall Throughput to range
export const getThroughputRangeLabel = (valMbps) => {
  if (valMbps < 1000) return 'entry'; // < 1 Gbps
  if (valMbps >= 1000 && valMbps <= 10000) return 'mid'; // 1 - 10 Gbps
  if (valMbps > 10000 && valMbps <= 100000) return 'high'; // 10 - 100 Gbps
  return 'hyperscale'; // > 100 Gbps
};

// Helper: Classify Threat Protection to range
export const getThreatProtectionRangeLabel = (valMbps) => {
  if (valMbps < 1000) return 'entry'; // < 1 Gbps
  if (valMbps >= 1000 && valMbps <= 10000) return 'mid'; // 1 - 10 Gbps
  if (valMbps > 10000 && valMbps <= 50000) return 'high'; // 10 - 50 Gbps
  return 'hyperscale'; // > 50 Gbps
};

// Helper: Classify IPsec VPN to range
export const getIPsecVPNRangeLabel = (valMbps) => {
  if (valMbps < 5000) return 'entry'; // < 5 Gbps
  if (valMbps >= 5000 && valMbps <= 20000) return 'mid'; // 5 - 20 Gbps
  if (valMbps > 20000 && valMbps <= 100000) return 'high'; // 20 - 100 Gbps
  return 'hyperscale'; // > 100 Gbps
};

// Helper: Classify IPS to range
export const getIPSRangeLabel = (valMbps) => {
  if (valMbps < 1000) return 'entry'; // < 1 Gbps
  if (valMbps >= 1000 && valMbps <= 10000) return 'mid'; // 1 - 10 Gbps
  if (valMbps > 10000 && valMbps <= 50000) return 'high'; // 10 - 50 Gbps
  return 'hyperscale'; // > 50 Gbps
};

// Helper: Classify New Sessions/Sec to range
export const getNewSessionsRangeLabel = (val) => {
  if (val < 50000) return 'entry'; // < 50K
  if (val >= 50000 && val <= 250000) return 'mid'; // 50K - 250K
  if (val > 250000 && val <= 1000000) return 'high'; // 250K - 1M
  return 'hyperscale'; // > 1M
};

// Helper: Classify Local Storage to range
export const getLocalStorageRangeLabel = (valGB) => {
  if (valGB === 0) return 'none'; // None / N/A
  if (valGB < 120) return 'entry'; // < 120 GB
  if (valGB >= 120 && valGB <= 500) return 'mid'; // 120 - 500 GB
  return 'high'; // > 500 GB
};

// Helper: Categorize power supply descriptions to 'single' or 'dual' (multiple/redundant)
export const getPowerRedundancy = (powerStr) => {
  if (!powerStr) return 'single';
  const s = String(powerStr).toLowerCase().trim();
  
  if (s.includes('single') || s.includes('adapter') || s.includes('1 ps') || s.includes('1x') || s.includes('external power')) {
    return 'single';
  }
  
  if (s.includes('dual') || s.includes('redundant') || s.includes('redundancy') || s.includes('redundany') || 
      s.includes('quad') || s.includes('hexa') || s.includes('octa') || s.includes('multi') ||
      s.includes('2 ps') || s.includes('3 ps') || s.includes('4 ps') || s.includes('6 ps') || s.includes('8 ps') || 
      s.includes('2x') || s.includes('3x') || s.includes('4x') || s.includes('2×') || s.includes('4×') ||
      s.includes('2+') || s.includes('3+') || s.includes('4+') || s.includes('m+n') || 
      s.includes('hot-swap') || s.includes('hot swap')) {
    return 'dual';
  }
  
  // Fallback to extract numbers
  const psCountMatch = s.match(/(\d+)\s*(?:ps|power|supply|supplies)/);
  if (psCountMatch) {
    const count = parseInt(psCountMatch[1], 10);
    if (count > 1) return 'dual';
  }
  
  return 'single';
};

// Helper: Standardize company names for display
export const displayCompanyName = (name) => {
  if (!name) return '';
  const lowercase = name.toLowerCase().trim();
  if (lowercase === 'fortigate') return 'Fortinet FortiGate';
  if (lowercase === 'cisco') return 'Cisco';
  if (lowercase === 'paloalto' || lowercase === 'palo alto') return 'Palo Alto';
  if (lowercase === 'check point' || lowercase === 'checkpoint') return 'Check Point';
  return name.charAt(0).toUpperCase() + name.slice(1);
};

// Helper: Format conditions text so that each sentence starts on a new line with space
export const formatConditionsText = (text) => {
  if (!text) return '';
  const lines = String(text).split(/\r?\n/);
  
  const formattedElements = [];
  let elementIdx = 0;
  
  lines.forEach(line => {
    const trimmedLine = line.trim();
    if (!trimmedLine) return;
    
    // Split the line into sentences by period followed by space
    const sentences = trimmedLine.split(/\.\s+/);
    sentences.forEach(sentence => {
      const trimmedSentence = sentence.trim();
      if (!trimmedSentence) return;
      
      // Re-add period if it was stripped and it's not a bullet header without period
      let displaySentence = trimmedSentence;
      if (!displaySentence.endsWith('.') && !displaySentence.endsWith(':') && !displaySentence.endsWith('*') && !displaySentence.endsWith('¶')) {
        displaySentence += '.';
      }
      
      formattedElements.push(
        <div key={elementIdx++} style={{ marginBottom: '0.6rem', lineHeight: '1.4' }}>
          {displaySentence}
        </div>
      );
    });
  });
  
  return formattedElements;
};
