import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BarChart3, LineChart, PieChart, Users, Heart, MapPin, 
  Download, Share2, FileText, FileSpreadsheet, RefreshCw, Calendar, 
  Map, BookOpen, Award, Cpu, AlertTriangle, ShieldCheck, HelpCircle, 
  Activity, LayoutGrid, CheckCircle2, ChevronRight, Sparkles, Check, 
  Database, Play, CircleDot, Info, Maximize2, Share, Filter, Search, 
  Globe, LogOut, ArrowRight, ArrowUpRight, X, Printer 
} from 'lucide-react';
import Navbar from '../components/Navbar';
import OdishaSVG from '../components/OdishaSVG';
import { useLanguage } from '../context/LanguageContext';
import './Dashboard.css';

// ─── UTILITY: COUNTUP NUMERIC ANIMATOR ────────────────────────────
function CountUp({ end, prefix = "", suffix = "", decimals = 0 }) {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    let start = 0;
    const duration = 1500; // ms
    const startTime = performance.now();
    
    const update = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOutQuad = progress * (2 - progress);
      const current = start + easeOutQuad * (end - start);
      setCount(current);
      
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        setCount(end);
      }
    };
    
    requestAnimationFrame(update);
  }, [end]);

  return (
    <span>
      {prefix}
      {count.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
      {suffix}
    </span>
  );
}

// ─── UTILITY: MINI SPARKLINE TREND GRAPH ──────────────────────────
function Sparkline({ data, color = "#10b981" }) {
  const width = 80;
  const height = 24;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  
  const points = data.map((val, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - ((val - min) / range) * height;
    return `${x},${y}`;
  }).join(' ');

  return (
    <svg width={width} height={height} style={{ overflow: 'visible', marginLeft: 'auto' }}>
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
}

// ─── PROGRAM 1: NUTRITION BASKET GRAPHICAL VISUALIZATIONS ──────────
function InteractiveBarChart({ data, onClick }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const maxVal = Math.max(...data.map(d => d.value)) || 1;
  const height = 180;
  const width = 360;
  const padding = 24;
  
  return (
    <div className="chart-wrapper">
      <svg viewBox={`0 0 ${width} ${height}`} className="db-w-full db-h-full">
        {/* Grid horizontal guidelines */}
        {[0, 0.25, 0.5, 0.75, 1].map((r, i) => (
          <line 
            key={i} 
            x1={padding} 
            y1={padding + r * (height - 2 * padding)} 
            x2={width - padding} 
            y2={padding + r * (height - 2 * padding)} 
            stroke="rgba(16, 185, 129, 0.08)" 
            strokeWidth="1" 
          />
        ))}
        {data.map((d, i) => {
          const barHeight = (d.value / maxVal) * (height - 2 * padding);
          const barWidth = 20;
          const x = padding + (i * (width - 2 * padding)) / data.length + 15;
          const y = height - padding - barHeight;
          return (
            <g key={i} onMouseEnter={() => setHoveredIdx(i)} onMouseLeave={() => setHoveredIdx(null)} onClick={() => onClick && onClick(d.label)} style={{ cursor: 'pointer' }}>
              <rect
                x={x}
                y={y}
                width={barWidth}
                height={barHeight}
                rx={4}
                fill={hoveredIdx === i ? '#10b981' : 'rgba(16, 185, 129, 0.55)'}
                style={{ transition: 'all 0.3s ease' }}
              />
              <text 
                x={x + barWidth/2} 
                y={height - 6} 
                textAnchor="middle" 
                fill="#64748b" 
                fontSize="9"
                fontWeight="600"
              >
                {d.label}
              </text>
            </g>
          )
        })}
      </svg>
      {hoveredIdx !== null && (
        <div className="chart-tooltip">
          <div>{data[hoveredIdx].label}</div>
          <div style={{ fontWeight: 800, color: '#10b981' }}>{data[hoveredIdx].value.toLocaleString()} Kits</div>
        </div>
      )}
    </div>
  )
}

function LineGraph({ data, onClick }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const maxVal = Math.max(...data.map(d => d.value)) || 1;
  const minVal = Math.min(...data.map(d => d.value)) || 0;
  const range = maxVal - minVal || 1;
  const height = 180;
  const width = 360;
  const padding = 24;
  
  const points = data.map((d, i) => {
    const x = padding + (i * (width - 2 * padding)) / (data.length - 1);
    const y = height - padding - ((d.value - minVal) / range) * (height - 2 * padding);
    return { x, y };
  });
  
  const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaD = `${pathD} L ${points[points.length-1].x} ${height - padding} L ${points[0].x} ${height - padding} Z`;
  
  return (
    <div className="chart-wrapper">
      <svg viewBox={`0 0 ${width} ${height}`} className="db-w-full db-h-full">
        <defs>
          <linearGradient id="basket-line-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
          </linearGradient>
        </defs>
        
        {[0, 0.25, 0.5, 0.75, 1].map((r, i) => (
          <line 
            key={i} 
            x1={padding} 
            y1={padding + r * (height - 2 * padding)} 
            x2={width - padding} 
            y2={padding + r * (height - 2 * padding)} 
            stroke="rgba(16, 185, 129, 0.08)" 
            strokeWidth="1" 
          />
        ))}
        
        <path d={areaD} fill="url(#basket-line-grad)" />
        <path d={pathD} fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" />
        
        {points.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r={hoveredIdx === i ? 5 : 3.5}
            fill={hoveredIdx === i ? '#ffffff' : '#10b981'}
            stroke="#10b981"
            strokeWidth="1.5"
            onMouseEnter={() => setHoveredIdx(i)}
            onMouseLeave={() => setHoveredIdx(null)}
            onClick={() => onClick && onClick(data[i].label)}
            style={{ transition: 'all 0.2s ease', cursor: 'pointer' }}
          />
        ))}
        {data.map((d, i) => (
          <text 
            key={i} 
            x={points[i].x} 
            y={height - 6} 
            textAnchor="middle" 
            fill="#64748b" 
            fontSize="9"
            fontWeight="600"
          >
            {d.label}
          </text>
        ))}
      </svg>
      {hoveredIdx !== null && (
        <div className="chart-tooltip">
          <div>{data[hoveredIdx].label}</div>
          <div style={{ fontWeight: 800, color: '#10b981' }}>{data[hoveredIdx].value}% Growth</div>
        </div>
      )}
    </div>
  )
}

function SegmentPieChart({ data, onClick }) {
  const total = data.reduce((acc, curr) => acc + curr.value, 0);
  const size = 160;
  const radius = 55;
  const strokeWidth = 14;
  const circumference = 2 * Math.PI * radius;
  let accumulatedPercent = 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '100%' }}>
      <div style={{ position: 'relative', width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          {data.map((d, i) => {
            const pct = d.value / total;
            const strokeLength = pct * circumference;
            const strokeOffset = circumference - (accumulatedPercent * circumference);
            accumulatedPercent += pct;
            
            return (
              <circle
                key={i}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="transparent"
                stroke={d.color}
                strokeWidth={strokeWidth}
                strokeDasharray={`${strokeLength} ${circumference}`}
                strokeDashoffset={strokeOffset}
                transform={`rotate(-90 ${size / 2} ${size / 2})`}
                style={{ transition: 'stroke-dashoffset 0.8s ease', cursor: 'pointer' }}
                onClick={() => onClick && onClick(d.label)}
              />
            )
          })}
        </svg>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
          <span style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a' }}>{total}%</span>
          <span style={{ fontSize: '9px', textTransform: 'uppercase', color: '#64748b', fontWeight: 700 }}>Composition</span>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', marginTop: '16px', width: '100%' }}>
        {data.map((d, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', cursor: 'pointer' }} onClick={() => onClick && onClick(d.label)}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: d.color, flexShrink: 0 }} />
            <span style={{ color: '#475569', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>{d.label}</span>
            <span style={{ color: '#0f172a', fontWeight: 700, marginLeft: 'auto' }}>{d.value}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function AgeDoughnutChart({ data, onClick }) {
  const total = data.reduce((acc, curr) => acc + curr.value, 0);
  const size = 160;
  const radius = 55;
  const strokeWidth = 14;
  const circumference = 2 * Math.PI * radius;
  let accumulatedPercent = 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '100%' }}>
      <div style={{ position: 'relative', width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          {data.map((d, i) => {
            const pct = d.value / total;
            const strokeLength = pct * circumference;
            const strokeOffset = circumference - (accumulatedPercent * circumference);
            accumulatedPercent += pct;
            
            return (
              <circle
                key={i}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="transparent"
                stroke={d.color}
                strokeWidth={strokeWidth}
                strokeDasharray={`${strokeLength} ${circumference}`}
                strokeDashoffset={strokeOffset}
                transform={`rotate(-90 ${size / 2} ${size / 2})`}
                style={{ transition: 'stroke-dashoffset 0.8s ease', cursor: 'pointer' }}
                onClick={() => onClick && onClick(d.label)}
              />
            )
          })}
        </svg>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
          <span style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a' }}>{total.toLocaleString()}</span>
          <span style={{ fontSize: '9px', textTransform: 'uppercase', color: '#64748b', fontWeight: 700 }}>Children</span>
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '16px', width: '100%' }}>
        {data.map((d, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px', cursor: 'pointer' }} onClick={() => onClick && onClick(d.label)}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: d.color, flexShrink: 0 }} />
            <span style={{ color: '#475569' }}>{d.label}</span>
            <span style={{ color: '#0f172a', fontWeight: 700, marginLeft: 'auto' }}>{d.value.toLocaleString()} ({((d.value/total)*100).toFixed(0)}%)</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function Heatmap({ data, onClick }) {
  const colors = ['#f0fdf4', '#dcfce7', '#bbf7d0', '#86efac', '#4ade80', '#22c55e', '#16a34a', '#15803d'];
  return (
    <div className="chart-wrapper">
      <svg viewBox="0 0 320 180" className="db-w-full db-h-full">
        {data.map((row, rIdx) => 
          row.map((cell, cIdx) => {
            const width = 60;
            const height = 30;
            const x = 10 + cIdx * 65;
            const y = 10 + rIdx * 35;
            const colorIdx = Math.min(Math.floor((cell.value / 100) * colors.length), colors.length - 1);
            return (
              <g key={`${rIdx}-${cIdx}`} style={{ cursor: 'pointer' }} onClick={() => onClick && onClick(cell.label)}>
                <rect
                  x={x}
                  y={y}
                  width={width}
                  height={height}
                  fill={colors[colorIdx]}
                  className="heatmap-cell"
                />
                <text 
                  x={x + width/2} 
                  y={y + height/2 + 3} 
                  textAnchor="middle" 
                  fill={colorIdx > 4 ? '#ffffff' : '#1e293b'} 
                  fontSize="8"
                  fontWeight="700"
                >
                  {cell.label}
                </text>
              </g>
            )
          })
        )}
      </svg>
    </div>
  )
}

function StackedAreaChart({ data, onClick }) {
  const maxVal = Math.max(...data.map(d => d.actual + d.target)) || 1;
  const height = 180;
  const width = 360;
  const padding = 24;
  
  const targetPoints = data.map((d, i) => {
    const x = padding + (i * (width - 2 * padding)) / (data.length - 1);
    const y = height - padding - (d.target / maxVal) * (height - 2 * padding);
    return { x, y };
  });

  const actualPoints = data.map((d, i) => {
    const x = padding + (i * (width - 2 * padding)) / (data.length - 1);
    const y = height - padding - ((d.target + d.actual) / maxVal) * (height - 2 * padding);
    return { x, y };
  });

  const getAreaD = (pts) => {
    const path = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
    return `${path} L ${pts[pts.length-1].x} ${height - padding} L ${pts[0].x} ${height - padding} Z`;
  };

  return (
    <div className="chart-wrapper">
      <svg viewBox={`0 0 ${width} ${height}`} className="db-w-full db-h-full">
        <path d={getAreaD(actualPoints)} fill="rgba(16, 185, 129, 0.2)" />
        <path d={getAreaD(targetPoints)} fill="rgba(16, 185, 129, 0.4)" />
        {data.map((d, i) => (
          <g key={i} style={{ cursor: 'pointer' }} onClick={() => onClick && onClick(d.label)}>
            <text 
              x={targetPoints[i].x} 
              y={height - 6} 
              textAnchor="middle" 
              fill="#64748b" 
              fontSize="9"
              fontWeight="600"
            >
              {d.label}
            </text>
            <circle
              cx={actualPoints[i].x}
              cy={actualPoints[i].y}
              r="4"
              fill="#ffffff"
              stroke="#10b981"
              strokeWidth="1.5"
            />
          </g>
        ))}
      </svg>
    </div>
  )
}

function SankeyFlow({ onClickNode }) {
  return (
    <div className="chart-wrapper">
      <svg viewBox="0 0 420 180" className="db-w-full db-h-full">
        {/* Curved Flow links */}
        <path d="M 60 40 C 140 40, 140 70, 220 70" className="sankey-link" strokeWidth="15" />
        <path d="M 60 120 C 140 120, 140 70, 220 70" className="sankey-link" strokeWidth="8" />
        <path d="M 220 70 C 300 70, 300 45, 380 45" className="sankey-link" strokeWidth="10" />
        <path d="M 220 70 C 300 70, 300 135, 380 135" className="sankey-link" strokeWidth="12" />

        {/* Nodes */}
        <g style={{ cursor: 'pointer' }} onClick={() => onClickNode && onClickNode('State Depot', 'Central Hub reserve details, sourcing 8,900 baskets monthly.')}>
          <rect x="10" y="20" width="50" height="40" rx="6" fill="#3b82f6" />
          <text x="35" y="40" textAnchor="middle" dominantBaseline="middle" fill="#ffffff" fontSize="8" fontWeight="800">
            <tspan x="35" dy="-5">State</tspan>
            <tspan x="35" dy="10">Depot</tspan>
          </text>
        </g>

        <g style={{ cursor: 'pointer' }} onClick={() => onClickNode && onClickNode('NGO Partner', 'Sourcing local agricultural pulses and millets directly.')}>
          <rect x="10" y="100" width="50" height="40" rx="6" fill="#6366f1" />
          <text x="35" y="120" textAnchor="middle" dominantBaseline="middle" fill="#ffffff" fontSize="8" fontWeight="800">
            <tspan x="35" dy="-5">NGO</tspan>
            <tspan x="35" dy="10">Partner</tspan>
          </text>
        </g>

        <g style={{ cursor: 'pointer' }} onClick={() => onClickNode && onClickNode('Anganwadi Warehouse', 'Central transit warehouse monitoring distribution logs.')}>
          <rect x="175" y="50" width="90" height="40" rx="6" fill="#10b981" />
          <text x="220" y="70" textAnchor="middle" dominantBaseline="middle" fill="#ffffff" fontSize="8" fontWeight="800">Anganwadi Warehouse</text>
        </g>

        <g style={{ cursor: 'pointer' }} onClick={() => onClickNode && onClickNode('Rural Blocks', 'Supply destination covering 9 distinct blocks in Keonjhar and Kalahandi.')}>
          <rect x="360" y="25" width="50" height="40" rx="6" fill="#f59e0b" />
          <text x="385" y="45" textAnchor="middle" dominantBaseline="middle" fill="#ffffff" fontSize="8" fontWeight="800">
            <tspan x="385" dy="-5">Rural</tspan>
            <tspan x="385" dy="10">Blocks</tspan>
          </text>
        </g>

        <g style={{ cursor: 'pointer' }} onClick={() => onClickNode && onClickNode('Families', 'Target beneficiaries currently monitoring nutritional thresholds.')}>
          <rect x="360" y="115" width="50" height="40" rx="6" fill="#ec4899" />
          <text x="385" y="135" textAnchor="middle" dominantBaseline="middle" fill="#ffffff" fontSize="8" fontWeight="800">Families</text>
        </g>
      </svg>
    </div>
  )
}

function RadarChart({ data, onClick }) {
  const center = 90;
  const radius = 60;
  const angles = [0, 72, 144, 216, 288];
  
  const getCoordinates = (index, value) => {
    const radians = (angles[index] * Math.PI) / 180 - Math.PI / 2;
    const x = center + radius * (value / 100) * Math.cos(radians);
    const y = center + radius * (value / 100) * Math.sin(radians);
    return { x, y };
  };

  const polyPoints = data.map((d, i) => {
    const { x, y } = getCoordinates(i, d.value);
    return `${x},${y}`;
  }).join(' ');

  const scalePoints = [0.25, 0.5, 0.75, 1].map((scale) => {
    return angles.map((angle) => {
      const radians = (angle * Math.PI) / 180 - Math.PI / 2;
      const x = center + radius * scale * Math.cos(radians);
      const y = center + radius * scale * Math.sin(radians);
      return `${x},${y}`;
    }).join(' ');
  });

  return (
    <div className="chart-wrapper">
      <svg viewBox="0 0 220 200" className="db-w-full db-h-full">
        {scalePoints.map((points, i) => (
          <polygon key={i} points={points} fill="none" stroke="rgba(16, 185, 129, 0.12)" strokeWidth="1" />
        ))}
        {angles.map((angle, i) => {
          const radians = (angle * Math.PI) / 180 - Math.PI / 2;
          const x = center + radius * Math.cos(radians);
          const y = center + radius * Math.sin(radians);
          return (
            <line key={i} x1={center} y1={center} x2={x} y2={y} stroke="rgba(16, 185, 129, 0.12)" strokeWidth="1" />
          )
        })}
        <polygon points={polyPoints} fill="rgba(16, 185, 129, 0.25)" stroke="#10b981" strokeWidth="2" />
        
        {data.map((d, i) => {
          const radians = (angles[i] * Math.PI) / 180 - Math.PI / 2;
          const x = center + (radius + 15) * Math.cos(radians);
          const y = center + (radius + 10) * Math.sin(radians);
          return (
            <text
              key={i}
              x={x}
              y={y}
              textAnchor="middle"
              fill="#475569"
              fontSize="8"
              fontWeight="700"
              style={{ cursor: 'pointer' }}
              onClick={() => onClick && onClick(d.label)}
            >
              {d.label}
            </text>
          )
        })}
      </svg>
    </div>
  )
}

function HorizontalBarChart({ data, onClick }) {
  const maxVal = Math.max(...data.map(d => d.value)) || 1;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%' }}>
      {data.map((d, i) => {
        const pct = (d.value / maxVal) * 100;
        return (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '12px', cursor: 'pointer' }} onClick={() => onClick && onClick(d.label)}>
            <span style={{ width: '40px', fontWeight: 700, color: '#475569' }}>{d.label}</span>
            <div style={{ flex: 1, height: '10px', background: 'rgba(16, 185, 129, 0.08)', borderRadius: '99px', overflow: 'hidden' }}>
              <div style={{ width: `${pct}%`, height: '100%', background: '#10b981', borderRadius: '99px', transition: 'width 1s ease' }} />
            </div>
            <span style={{ width: '40px', fontWeight: 800, color: '#0f172a', textAlign: 'right' }}>{d.value}</span>
          </div>
        )
      })}
    </div>
  )
}

function AIConfidenceGauge({ score }) {
  const size = 160;
  const radius = 50;
  const circumference = Math.PI * radius;
  const strokeOffset = circumference - (score / 100) * circumference;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyItems: 'center', justifyContent: 'center', width: '100%' }}>
      <div style={{ position: 'relative', width: size, height: size / 2 + 10 }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ overflow: 'visible' }}>
          <path
            d={`M ${size/2 - radius} ${size/2} A ${radius} ${radius} 0 0 1 ${size/2 + radius} ${size/2}`}
            fill="none"
            stroke="rgba(16, 185, 129, 0.1)"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d={`M ${size/2 - radius} ${size/2} A ${radius} ${radius} 0 0 1 ${size/2 + radius} ${size/2}`}
            fill="none"
            stroke="#10b981"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeOffset}
            style={{ transition: 'stroke-dashoffset 1s ease' }}
          />
          <line
            x1={size/2}
            y1={size/2}
            x2={size/2 - radius + 10}
            y2={size/2}
            stroke="#0f172a"
            strokeWidth="2.5"
            strokeLinecap="round"
            transform={`rotate(${(score/100) * 180} ${size/2} ${size/2})`}
            style={{ transition: 'transform 1s ease', transformOrigin: 'center' }}
          />
        </svg>
        <div style={{ position: 'absolute', bottom: '0px', left: '0px', right: '0px', textAlign: 'center' }}>
          <span style={{ fontSize: '20px', fontWeight: 900, color: '#0f172a' }}>{score}%</span>
          <div style={{ fontSize: '9px', textTransform: 'uppercase', color: '#64748b', fontWeight: 700 }}>Accuracy Rate</div>
        </div>
      </div>
    </div>
  )
}

function ScatterPlot({ data, onClick }) {
  const height = 150;
  const width = 300;
  const padding = 20;

  return (
    <div className="chart-wrapper">
      <svg viewBox={`0 0 ${width} ${height}`} className="db-w-full db-h-full">
        <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="rgba(16, 185, 129, 0.2)" strokeWidth="1" />
        <line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="rgba(16, 185, 129, 0.2)" strokeWidth="1" />
        
        {data.map((pt, i) => {
          const cx = padding + (pt.x / 100) * (width - 2 * padding);
          const cy = height - padding - (pt.y / 100) * (height - 2 * padding);
          return (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r="4.5"
              fill="#10b981"
              stroke="#ffffff"
              strokeWidth="1.5"
              style={{ cursor: 'pointer' }}
              onClick={() => onClick && onClick(pt)}
            >
              <title>{`Assessments: ${pt.x * 150}, Accuracy: ${pt.y}%`}</title>
            </circle>
          )
        })}
      </svg>
    </div>
  )
}

// ─── HEADER UTILITY WIDGETS ───────────────────────────────────────
function LiveClock() {
  const [time, setTime] = useState(new Date());
  
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (t) => {
    return t.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true });
  };
  
  const formatDate = (t) => {
    const day = t.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase();
    const dateStr = t.toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase();
    return `${day} ${dateStr}`;
  };

  return (
    <div className="utility-pill" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', lineHeight: '1.2', padding: '4px 14px', height: '38px', minWidth: '120px' }}>
      <span style={{ fontSize: '9px', fontWeight: 800, color: '#64748b', letterSpacing: '0.05em' }}>{formatDate(time)}</span>
      <span style={{ fontSize: '11px', fontWeight: 800, color: '#0f172a', fontFamily: 'monospace', letterSpacing: '0.02em' }}>{formatTime(time)}</span>
    </div>
  );
}



function LiveStatusIndicator() {
  return (
    <div className="utility-pill" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '0 14px', height: '38px' }}>
      <span className="live-pulse-dot" style={{ width: '8px', height: '8px' }} />
      <span style={{ fontSize: '11px', fontWeight: 800, color: '#047857', letterSpacing: '0.05em' }}>LIVE DATA</span>
    </div>
  );
}

function SystemHealthBadge() {
  return (
    <div className="utility-pill" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '0 14px', height: '38px', background: 'rgba(16, 185, 129, 0.08)', borderColor: 'rgba(16, 185, 129, 0.2)' }}>
      <Activity size={14} className="heartbeat-icon" style={{ color: '#10b981' }} />
      <span style={{ fontSize: '11px', fontWeight: 800, color: '#047857', letterSpacing: '0.05em' }}>SYSTEM HEALTHY</span>
    </div>
  );
}

function WeatherWidget() {
  return (
    <div className="utility-pill" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '0 14px', height: '38px' }}>
      <span style={{ fontSize: '14px' }}>☀️</span>
      <span style={{ fontSize: '12px', fontWeight: 800, color: '#0f172a' }}>31°C</span>
      <span style={{ fontSize: '11px', fontWeight: 700, color: '#64748b' }}>Bhubaneswar</span>
    </div>
  );
}

function LastUpdated() {
  return (
    <div className="utility-pill" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '0 14px', height: '38px' }}>
      <RefreshCw size={12} className="spin-refresh-icon" style={{ color: '#64748b' }} />
      <span style={{ fontSize: '11px', fontWeight: 700, color: '#64748b' }}>Updated 2 mins ago</span>
    </div>
  );
}


const WIDGET_METADATA_MAP = {
  // --- KPI Cards (Nutrition Basket) ---
  families: {
    title: "Families Supported",
    shortExplanation: "Tracks the total number of families receiving active support",
    means: "This card shows the cumulative count of families enrolled in the NutriNova support program. These families receive monthly high-protein nutrition baskets, counseling, and recovery tracking.",
    matters: "Monitoring family enrollment helps verify the breadth of our social outreach and ensures that resources are allocated to households with the highest vulnerability indices.",
    uses: "NutriNova uses this count to plan logistics, procure food supplies, and evaluate scale progress against our district-level target commitments.",
    insights: ["Enrolled families increased by 12% in the last 30 days.", "Balangir district accounts for the largest share (42%).", "94% of families report improved food security scores."],
    action: "Expand community volunteer outreach to enroll an additional 500 households in Balangir.",
    learnMore: "Families Supported measures active households. Enrolled families receive direct support including monthly dry ration kits and health checks.",
    aiInsight: "🤖 AI predicts family enrollments will reach 18,000 by next quarter, driven by the new volunteer recruitment drive in Kalahandi.",
    story: "In Balangir, the Sahoo family saw child recovery within 3 months of joining the program, paving the way for similar local enrollments.",
    status: "🟢 Excellent",
    statusText: "Enrollment is progressing 5% ahead of the Q2 milestone.",
    color: "#2E7D32",
    relatedKPIs: ["Kits Distributed", "Active Beneficiaries"],
    comparative: {
      current: "15,240",
      previous: "13,600",
      target: "15,000",
      avg: "14,100",
      best: "Balangir (6,400)",
      worst: "Kalahandi (4,120)",
      trend: "Upward (+12%)",
      forecast: "16,800 next month"
    }
  },
  kits: {
    title: "Kits Distributed",
    shortExplanation: "Tracks high-protein nutrition basket distributions",
    means: "This count represents the total number of high-protein food baskets successfully distributed to families and TB patients since inception.",
    matters: "It measures the actual physical delivery of nutritional support to the field, representing the core operation of our logistics chain.",
    uses: "We cross-reference kit counts with inventory levels at rural block warehouses to prevent supply disruptions.",
    insights: ["Reached 89,120 kits cumulative.", "Average distribution time decreased by 2.4 days.", "98.7% delivery success rate reported."],
    action: "Optimize warehouse transit routes to reduce logistics delays in Keonjhar.",
    learnMore: "Kits Distributed measures physical supply logs. Baskets contain millets, pulses, oil, milk powder, and soya chunks.",
    aiInsight: "🤖 Supply chain anomalies are at an all-time low. AI recommends keeping a 15% reserve buffer at the Kalahandi depot.",
    story: "After introducing digital barcode tracking, kit loss rate dropped to absolute zero in all pilot blocks.",
    status: "🟢 Excellent",
    statusText: "Logistics pipeline is fully optimized and running at maximum throughput.",
    color: "#2E7D32",
    relatedKPIs: ["Families Supported", "Recovery Rate"],
    comparative: {
      current: "89,120",
      previous: "82,200",
      target: "88,000",
      avg: "80,100",
      best: "Keonjhar (32,000)",
      worst: "Kalahandi (28,000)",
      trend: "Upward (+8.4%)",
      forecast: "95,000 next month"
    }
  },
  districts: {
    title: "District Coverage",
    shortExplanation: "Number of active rural healthcare zones",
    means: "This metric displays the number of districts in Odisha where NutriNova is actively implementing its nutrition and digital programs.",
    matters: "Expanding district coverage is key to achieving statewide scale and addressing regional health inequalities.",
    uses: "Used to determine resource distribution and identify border blocks that require cross-district coordination.",
    insights: ["Currently active in 3 core districts.", "Preparations underway for Sundargarh expansion.", "Compliance guidelines successfully standardized across all 3 zones."],
    action: "Initiate demographic surveys in Sundargarh to prepare for expansion.",
    learnMore: "District Coverage represents administrative zones. Currently covering Balangir, Keonjhar, and Kalahandi.",
    aiInsight: "🤖 AI analysis indicates that expanding to Sundargarh will target an additional 3,500 children within six months.",
    story: "Odisha Health Department has cited our multi-district deployment as a model framework for public-private health partnerships.",
    status: "🟢 Excellent",
    statusText: "Operations are stable and fully active across all targeted regions.",
    color: "#2E7D32",
    relatedKPIs: ["Families Supported", "Kits Distributed"],
    comparative: {
      current: "3 Districts",
      previous: "3 Districts",
      target: "3 Districts",
      avg: "3 Districts",
      best: "Keonjhar",
      worst: "Kalahandi",
      trend: "Stable",
      forecast: "4 Districts next quarter"
    }
  },
  recovery: {
    title: "Nutrition Recovery Rate",
    shortExplanation: "Percentage of children completing recovery successfully",
    means: "The percentage of enrolled children who successfully cross the healthy nutritional thresholds within the standard 6-month cycle.",
    matters: "This is the primary outcome indicator showing the clinical and physiological effectiveness of our food interventions.",
    uses: "We adjust the protein/calorie composition of food baskets if the recovery rate in a block drops below the 90% benchmark.",
    insights: ["Current recovery rate stands at 94.2%.", "Keonjhar leads with 95.8% recovery.", "Average recovery time shortened from 5.2 to 4.5 months."],
    action: "Conduct localized diet evaluations in blocks showing recovery rates below 92%.",
    learnMore: "Recovery Rate measures clinical success. It tracks weight-for-age and BMI indicators over a 180-day monitoring window.",
    aiInsight: "🤖 High recovery rate in Keonjhar correlates strongly with high smart board engagement scores in the area.",
    story: "Through close monitoring, a block in Balangir raised its recovery index from 84% to 92% in just one cycle.",
    status: "🟢 Excellent",
    statusText: "Average recovery rate is well above the national public benchmark of 85%.",
    color: "#2E7D32",
    relatedKPIs: ["Active Beneficiaries", "Monthly Growth"],
    comparative: {
      current: "94.2%",
      previous: "92.1%",
      target: "92.0%",
      avg: "93.4%",
      best: "Keonjhar (95.8%)",
      worst: "Balangir (92.4%)",
      trend: "Upward (+2.1%)",
      forecast: "95.0% next month"
    }
  },
  active: {
    title: "Active Beneficiaries",
    shortExplanation: "Total active child and maternal registrations",
    means: "Tracks the number of children and mothers currently registered and actively participating in the daily monitoring feed.",
    matters: "Gives a real-time count of active program participants to ensure that none are left without support.",
    uses: "Helps field officers check attendance, monitor diagnostic alerts, and organize healthcare visits.",
    insights: ["5,420 active beneficiary logs.", "Severe alert flags decreased by 4% globally.", "Daily reporting compliance reached 96.5%."],
    action: "Deploy additional mobile screening kits to blocks with rising diagnostic alerts.",
    learnMore: "Active Beneficiaries represents people actively submitting diagnostic data or receiving kits this month.",
    aiInsight: "🤖 AI alert triggers have decreased, indicating positive clinical progression among registered children.",
    story: "Real-time diagnostic logs helped identify a severe wasting case in Kalahandi, triggering life-saving medical intervention.",
    status: "🟡 Needs Monitoring",
    statusText: "While overall health is high, active flags in Patnagarh require close inspection.",
    color: "#FFA726",
    relatedKPIs: ["Recovery Rate", "Families Supported"],
    comparative: {
      current: "5,420",
      previous: "5,650",
      target: "5,500",
      avg: "5,200",
      best: "Balangir (2,100)",
      worst: "Kalahandi (1,520)",
      trend: "Slight decrease (due to successful graduations)",
      forecast: "5,300 next month"
    }
  },
  growth: {
    title: "Monthly Growth Rate",
    shortExplanation: "Month-on-month program acceleration rate",
    means: "Measures the growth percentage of beneficiary outreach and kits distributed compared to the previous month.",
    matters: "Indicates the speed of our scaling efforts and highlights operational bottlenecks or rapid expansion zones.",
    uses: "Used by the board to assess growth velocity and allocate operational budgets for recruitment and procurement.",
    insights: ["Monthly growth accelerated to 12.4%.", "Driven by new digital classroom rollouts.", "Volunteer acquisition rate grew by 15%."],
    action: "Maintain recruitment velocity to match the expanding digital classroom footprints.",
    learnMore: "Growth Rate measures mathematical acceleration. It compares the sum of all KPIs month-on-month.",
    aiInsight: "🤖 AI forecasting indicates growth will stabilize at 10% as coverage matures in the active districts.",
    story: "Scaling our volunteer framework enabled us to achieve double-digit growth for three consecutive quarters.",
    status: "🟢 Excellent",
    statusText: "Expansion speed is fully aligned with our yearly scaling targets.",
    color: "#2E7D32",
    relatedKPIs: ["Families Supported", "Kits Distributed"],
    comparative: {
      current: "12.4%",
      previous: "10.6%",
      target: "10.0%",
      avg: "11.2%",
      best: "Kalahandi (+15%)",
      worst: "Balangir (+9%)",
      trend: "Upward (+1.8%)",
      forecast: "11.5% next month"
    }
  },
  map: {
    title: "Regional Coverage Map",
    shortExplanation: "Geographic mapping of beneficiary indices",
    means: "An interactive geographic representation of program coverage across Odisha, highlighting Keonjhar, Balangir, and Kalahandi.",
    matters: "Enables users to analyze spatial patterns of recovery and identify geographic clusters of malnutrition.",
    uses: "Helps select location coordinates for new Anganwadi setups and warehouse hubs.",
    insights: ["Keonjhar shows the highest recovery rate at 95.8%.", "Balangir has the largest absolute beneficiary footprint.", "Kalahandi has achieved 94.4% recovery with 325 centers."],
    action: "Perform a spatial survey in the border blocks of Balangir and Kalahandi.",
    learnMore: "The interactive map uses SVG pathways to represent district-level data. Hovering over active districts reveals real-time metrics.",
    aiInsight: "🤖 Spatial clustering indicates that deploying a mini-hub on the Keonjhar-Mayurbhanj border would optimize local distribution.",
    story: "Transitioning to SVG-based spatial mapping helped reduce mapping lag and improved field deployment times by 12%.",
    status: "🟢 Excellent",
    statusText: "All active districts are reporting healthy spatial coverage with zero blind spots.",
    color: "#2E7D32",
    relatedKPIs: ["District Coverage", "Families Supported"],
    comparative: {
      current: "3 Districts",
      previous: "3 Districts",
      target: "3 Districts",
      avg: "3 Districts",
      best: "Keonjhar",
      worst: "Balangir",
      trend: "Symmetric",
      forecast: "4 Districts active soon"
    }
  },
  trends_bar: {
    title: "Kit Distribution Trends",
    shortExplanation: "Monthly food basket distribution volumes",
    means: "Displays the monthly volume of high-protein nutrition baskets distributed over the last six months.",
    matters: "Verifies the scalability and consistency of the supply chain over seasonal cycles.",
    uses: "Used to audit dispatch logs and align logistics capacity with crop harvest seasons.",
    insights: ["June saw the highest volume with 18,912 kits.", "Steady upward trend from 12,400 in January.", "Supply chain maintained 99.8% reliability during monsoon."],
    action: "Schedule logistics maintenance before the peak crop harvest months.",
    learnMore: "This bar chart represents month-on-month supply dispatches. Baskets are delivered to local warehouse hubs first.",
    aiInsight: "🤖 AI analysis recommends increasing procurement targets by 10% to prevent supply bottlenecks in winter.",
    story: "Automated warehouse alerts implemented in March helped prevent a major supply shortage in rural Kalahandi.",
    status: "🟢 Excellent",
    statusText: "Supply volumes are fully meeting the rising demand with zero dispatch failures.",
    color: "#2E7D32",
    relatedKPIs: ["Kits Distributed", "Families Supported"],
    comparative: {
      current: "18,912 Kits",
      previous: "16,800 Kits",
      target: "18,000 Kits",
      avg: "16,500 Kits",
      best: "June (18,912)",
      worst: "January (12,400)",
      trend: "Upward (+12.5%)",
      forecast: "19,500 kits next month"
    }
  },
  growth_line: {
    title: "Growth Metrics Timeline",
    shortExplanation: "Month-on-month expansion speed trend",
    means: "Graphs the acceleration rate of registrations and training programs over the last two quarters.",
    matters: "Allows administrators to see if scaling is linear or exponential, helping forecast long-term operational costs.",
    uses: "Used to evaluate the efficiency of volunteer groups and localized marketing campaigns.",
    insights: ["Growth peaked in June at 12.4%.", "Steady acceleration since March.", "Volunteer recruitment efficiency rose by 14%."],
    action: "Maintain current campaign styles to sustain double-digit expansion speed.",
    learnMore: "This line graph tracks month-on-month percentage growth in overall outreach indicators.",
    aiInsight: "🤖 Stable growth metrics validate the durability of the community volunteer model under scaling pressures.",
    story: "Shifting to peer-to-peer volunteer invitations in March led to a permanent increase in growth rate.",
    status: "🟢 Excellent",
    statusText: "Growth speed is well-balanced and sustainable within budget bounds.",
    color: "#2E7D32",
    relatedKPIs: ["Monthly Growth", "Active Beneficiaries"],
    comparative: {
      current: "12.4%",
      previous: "11.8%",
      target: "10.0%",
      avg: "10.8%",
      best: "June (12.4%)",
      worst: "January (8.5%)",
      trend: "Accelerating",
      forecast: "12.0% next month"
    }
  },
  composition_pie: {
    title: "Food Basket Composition",
    shortExplanation: "Nutritional distribution by food category weight",
    means: "Shows the percentage breakdown of the various high-protein ingredients included in each standard nutrition basket.",
    matters: "Ensures the basket maintains the correct clinical balance of protein, fats, and micronutrients prescribed for TB recovery.",
    uses: "Used by nutritionists to adjust ingredients based on regional dietary preferences and local crop prices.",
    insights: ["Rice constitutes 35% of the basket by weight.", "Pulses and millets make up a combined 35%.", "Soya chunks provide a highly concentrated protein source at 8%."],
    action: "Introduce locally sourced ragi to increase the millet portion in Kalahandi.",
    learnMore: "This pie chart shows weight-based ingredient distribution. The mix is optimized for caloric density and protein content.",
    aiInsight: "🤖 AI model suggests that raising the soya chunk portion by 2% would accelerate muscle mass recovery in target children.",
    story: "Replacing imported components with local millets reduced cost by 15% while improving glycemic index scores.",
    status: "🟢 Excellent",
    statusText: "All basket batches are compliant with WHO and National Health guidelines.",
    color: "#2E7D32",
    relatedKPIs: ["Kits Distributed", "Recovery Rate"],
    comparative: {
      current: "100%",
      previous: "100%",
      target: "100%",
      avg: "100%",
      best: "Optimal Mix",
      worst: "None",
      trend: "Stable",
      forecast: "Maintaining current ratio"
    }
  },
  age_doughnut: {
    title: "Beneficiary Age Groups",
    shortExplanation: "Demographic age breakdown of active children",
    means: "Illustrates the distribution of registered children across three primary developmental stages: 0-6 months, 6-24 months, and 2-5 years.",
    matters: "Helps customize pedagogy and nutrition because children in different age brackets require different support.",
    uses: "Directs the allocation of early learning toys vs. weaning food formulas to local centers.",
    insights: ["2y-5 years is the largest segment (4,220 children).", "Weaning age (6m-2y) covers 3,450 children.", "Infant cohort (0-6m) comprises 1,240 children."],
    action: "Procure additional sensory play cards specifically for the 6m-2y cohort.",
    learnMore: "This doughnut chart displays age-group demographics. The data is updated automatically during registration.",
    aiInsight: "🤖 Diagnostic logs indicate that the 6m-2y bracket shows the highest sensitivity to nutritional interventions.",
    story: "Deploying age-specific training cards helped improve local pedagogical engagement by 20% in Keonjhar.",
    status: "🟢 Excellent",
    statusText: "Coverage is balanced across all crucial early development age groups.",
    color: "#2E7D32",
    relatedKPIs: ["Active Beneficiaries", "Recovery Rate"],
    comparative: {
      current: "8,910 Children",
      previous: "8,600 Children",
      target: "8,500 Children",
      avg: "8,200 Children",
      best: "2-5y (4,220)",
      worst: "0-6m (1,240)",
      trend: "Growing",
      forecast: "9,200 children next month"
    }
  },
  support_heatmap: {
    title: "District Support Matrix",
    shortExplanation: "Sub-district performance and support heatmap",
    means: "A grid-based heatmap showcasing performance index scores across nine sub-districts (blocks) in Odisha.",
    matters: "Allows management to immediately spot underperforming blocks that require urgent operational support.",
    uses: "Determines the deployment schedule for mobile clinic vans and emergency nutrition supply drops.",
    insights: ["Patnagarh leads with a performance score of 92.", "Lanjigarh block is currently lowest at 35.", "Banspal block shows healthy progression at 85."],
    action: "Dispatch a specialized support team to Lanjigarh block to audit local distributions.",
    learnMore: "The heatmap uses color saturation to represent performance. Darker green blocks indicate high compliance and recovery.",
    aiInsight: "🤖 AI flags Lanjigarh block due to a temporary warehouse bottleneck. Supply redistribution is recommended.",
    story: "Using heatmap audits, Ghatgaon block was successfully guided from a low rating of 40 to 80 within one cycle.",
    status: "🟡 Needs Monitoring",
    statusText: "Lanjigarh and Champua blocks show low scores and require operational attention.",
    color: "#FFA726",
    relatedKPIs: ["Recovery Rate", "District Coverage"],
    comparative: {
      current: "Average 71.5",
      previous: "68.2",
      target: "80.0",
      avg: "71.5",
      best: "Patnagarh (92)",
      worst: "Ghatgaon (25)",
      trend: "Improving (+3.3 pts)",
      forecast: "75.0 average next month"
    }
  },
  recovery_stacked: {
    title: "Recovery Trends",
    shortExplanation: "Cumulative actual vs. target recovery timeline",
    means: "A stacked area chart displaying the cumulative recovery trend compared against our operational targets over six months.",
    matters: "Visualizes the gap between real-world results and targets, proving the direct impact of NutriNova.",
    uses: "Presented to health authorities to justify program expansion and secure public funding.",
    insights: ["June reached 94% target compliance.", "Actual recovery has consistently exceeded target parameters.", "Target gap narrowed by 4% since January."],
    action: "Establish more ambitious targets for the upcoming quarter to drive field performance.",
    learnMore: "This stacked area chart shows target values in darker green and actual extra recovery in lighter green.",
    aiInsight: "🤖 Forecast indicates a 95.5% recovery rate in July, continuing the positive trajectory.",
    story: "Overperforming targets for three cycles helped NutriNova gain statewide authorization for program extension.",
    status: "🟢 Excellent",
    statusText: "Actual performance has exceeded our pre-cycle targets by an average of 3.5%.",
    color: "#2E7D32",
    relatedKPIs: ["Recovery Rate", "Growth Metrics Timeline"],
    comparative: {
      current: "94% Actual",
      previous: "91% Actual",
      target: "90% Target",
      avg: "91.5% State",
      best: "June (+25 over target)",
      worst: "January (+12 over target)",
      trend: "Exceeding Targets",
      forecast: "95% actual next month"
    }
  },
  sankey_flow: {
    title: "Logistics Sankey Flow",
    shortExplanation: "Supply chain flow from source to beneficiary",
    means: "A directional flow diagram mapping how nutrition baskets travel from state depots and partners to blocks and families.",
    matters: "Exposes logistical bottlenecks and verifies that the supply chain is highly streamlined.",
    uses: "Used by the supply chain director to allocate shipping contracts and audit transit hubs.",
    insights: ["State Depot accounts for 65% of the initial supply.", "NGO Partners direct-source 35% locally.", "Transit through Anganwadi Warehouse takes less than 24 hours."],
    action: "Establish a backup storage facility near Patnagarh to protect against rain delays.",
    learnMore: "Sankey flow thickness represents supply volume. Curved paths show logical transit connections.",
    aiInsight: "🤖 AI analysis indicates that sourcing 5% more ingredients locally would reduce overall shipping costs by 8%.",
    story: "Mapping the Sankey flow helped eliminate an unnecessary warehouse stop, saving 1.2 days of transit time.",
    status: "🟢 Excellent",
    statusText: "The logistics channel is fully clear with zero active blockages or delay flags.",
    color: "#2E7D32",
    relatedKPIs: ["Kits Distributed", "District Coverage"],
    comparative: {
      current: "100% throughput",
      previous: "98% throughput",
      target: "100%",
      avg: "99%",
      best: "State Depot Hub",
      worst: "NGO Direct Link",
      trend: "Optimized",
      forecast: "Sustaining maximum capacity"
    }
  },

  // --- KPI Cards (Anganwadi Training) ---
  trained_workers: {
    title: "Workers Trained",
    shortExplanation: "Cumulative count of certified Anganwadi teachers",
    means: "Tracks the total number of local sevikas and teachers who have completed our standardized capacity building modules.",
    matters: "A higher count indicates stronger local teaching capacity, ensuring the program's sustainability.",
    uses: "Used to plan workshop sizes and distribute digital tablet computers to certified workers.",
    insights: ["3,450 workers successfully certified.", "150 new enrollments in July.", "96.4% certification compliance reached."],
    action: "Launch a fast-track training program in Kalahandi to meet the rising center numbers.",
    learnMore: "This counts certified individuals. Certification requires passing 5 diagnostic and pedagogical tests.",
    aiInsight: "🤖 AI predicts worker training completions will cross 4,000 by year-end, following new block approvals.",
    story: "A certified worker in Balangir successfully trained 5 of her peers, showing the multiplier effect of our program.",
    status: "🟢 Excellent",
    statusText: "Training output is 8% ahead of our seasonal projections.",
    color: "#2E7D32",
    relatedKPIs: ["Completion Rate", "Centers Covered"],
    comparative: {
      current: "3,450",
      previous: "3,300",
      target: "3,400",
      avg: "3,250",
      best: "Keonjhar (1,340)",
      worst: "Balangir (980)",
      trend: "Upward (+4.5%)",
      forecast: "3,600 next month"
    }
  },
  centers_covered: {
    title: "Centers Covered",
    shortExplanation: "Total Anganwadi centers in training network",
    means: "The number of local government Anganwadi centers incorporated into the training program.",
    matters: "Represents our operational reach inside the public education and health network.",
    uses: "Coordinates field visits and distributes educational posters and digital boards.",
    insights: ["842 active centers covered.", "92% of targeted regional presence.", "15 new centers added this month."],
    action: "Incorporate the remaining 8% of local centers in Keonjhar into the network.",
    learnMore: "Centers Covered represents physical facilities where the staff has completed or is undergoing training.",
    aiInsight: "🤖 Digital scale deployments are complete across 95% of active centers, improving diagnostic speed.",
    story: "Expanding training to a remote center in Kalahandi helped double local child attendance within a month.",
    status: "🟢 Excellent",
    statusText: "Coverage of public centers is progressing steadily toward 100% in active blocks.",
    color: "#2E7D32",
    relatedKPIs: ["Workers Trained", "District Coverage"],
    comparative: {
      current: "842 Centers",
      previous: "827",
      target: "850",
      avg: "810",
      best: "Keonjhar (342)",
      worst: "Kalahandi (325)",
      trend: "Steady growth (+1.8%)",
      forecast: "860 next month"
    }
  },
  training_districts: {
    title: "District Coverage",
    shortExplanation: "Number of active rural healthcare zones",
    means: "This metric displays the number of districts in Odisha where NutriNova is actively implementing its nutrition and digital programs.",
    matters: "Expanding district coverage is key to achieving statewide scale and addressing regional health inequalities.",
    uses: "Used to determine resource distribution and identify border blocks that require cross-district coordination.",
    insights: ["Currently active in 3 core districts.", "Preparations underway for Sundargarh expansion.", "Compliance guidelines successfully standardized across all 3 zones."],
    action: "Initiate demographic surveys in Sundargarh to prepare for expansion.",
    learnMore: "District Coverage represents administrative zones. Currently covering Balangir, Keonjhar, and Kalahandi.",
    aiInsight: "🤖 AI analysis indicates that expanding to Sundargarh will target an additional 3,500 children within six months.",
    story: "Odisha Health Department has cited our multi-district deployment as a model framework for public-private health partnerships.",
    status: "🟢 Excellent",
    statusText: "Operations are stable and fully active across all targeted regions.",
    color: "#2E7D32",
    relatedKPIs: ["Families Supported", "Kits Distributed"],
    comparative: {
      current: "3 Districts",
      previous: "3 Districts",
      target: "3 Districts",
      avg: "3 Districts",
      best: "Keonjhar",
      worst: "Kalahandi",
      trend: "Stable",
      forecast: "4 Districts next quarter"
    }
  },
  completion_rate: {
    title: "Completion Rate",
    shortExplanation: "Percentage of enrolled workers who graduate",
    means: "The ratio of registered workers who successfully finish all modules and pass the final certification test.",
    matters: "High completion rate proves that the training content is engaging and manageable for local workers.",
    uses: "Identifies complex modules that cause high dropout rates, prompting curriculum simplification.",
    insights: ["Completion rate reached 96.8%.", "Module completion time dropped by 15%.", "Post-training assessment scores rose by 18%."],
    action: "Review and simplify the pediatric digital log module to help struggling workers.",
    learnMore: "Completion rate tracks course progression. Graduation requires attending workshops and passing assessments.",
    aiInsight: "🤖 AI analysis indicates that adding voice-guided tutorials in local languages raised completion rates by 5%.",
    story: "A sevika in Balangir finished her certification despite local power issues, utilizing offline digital modules.",
    status: "🟢 Excellent",
    statusText: "The completion rate is well above our target benchmark of 95%.",
    color: "#2E7D32",
    relatedKPIs: ["Workers Trained", "Digital Modules"],
    comparative: {
      current: "96.8%",
      previous: "96.4%",
      target: "95.0%",
      avg: "95.8%",
      best: "Keonjhar (98.4%)",
      worst: "Balangir (94.8%)",
      trend: "Upward (+0.4%)",
      forecast: "97.0% next month"
    }
  },
  digital_modules: {
    title: "Digital Modules",
    shortExplanation: "Active interactive digital training courses",
    means: "The number of active learning modules available on the digital portal for Anganwadi workers.",
    matters: "Measures the depth and coverage of the capacity building curriculum.",
    uses: "Guides curriculum updates and organizes webinars for newly introduced modules.",
    insights: ["12 active digital modules.", "Includes pediatric log and hygiene modules.", "Uptime of the learning portal is 99.9%."],
    action: "Develop a new module specifically covering AI classroom diagnostics next month.",
    learnMore: "Digital modules are interactive courses hosted on the learning portal, accessible via mobile or tablet.",
    aiInsight: "🤖 High engagement with the pediatric log module correlates with fewer screening mistakes.",
    story: "Adding local language voice guides to the digital modules raised completion rates by 5%.",
    status: "🟢 Excellent",
    statusText: "All 12 modules are online with high user satisfaction ratings.",
    color: "#2E7D32",
    relatedKPIs: ["Completion Rate", "Workers Trained"],
    comparative: {
      current: "12 Modules",
      previous: "10",
      target: "12",
      avg: "11",
      best: "Pediatric Log",
      worst: "None",
      trend: "Steady",
      forecast: "13 modules next quarter"
    }
  },
  certificates: {
    title: "Certificates Issued",
    shortExplanation: "Trained workers completion awards issued",
    means: "The number of official capacity certificates issued to Anganwadi workers upon graduation.",
    matters: "Validates worker credentials and provides professional recognition, boosting motivation.",
    uses: "Coordinates award ceremonies and updates the certified worker database.",
    insights: ["3,120 certificates successfully issued.", "90.4% certification rate among enrolled workers.", "Certificates are co-signed by local health bodies."],
    action: "Organize the graduation ceremony for the Kalahandi cohort next week.",
    learnMore: "Certificates are awarded upon passing all 12 modules and the final assessment.",
    aiInsight: "🤖 Certified workers show a 20% higher screening efficiency score in daily logs.",
    story: "A certified sevika in Keonjhar described the certificate as a major career milestone, improving local trust.",
    status: "🟢 Excellent",
    statusText: "Certification issues are fully aligned with completion rates.",
    color: "#2E7D32",
    relatedKPIs: ["Workers Trained", "Completion Rate"],
    comparative: {
      current: "3,120 Certificates",
      previous: "2,950",
      target: "3,000",
      avg: "2,850",
      best: "Keonjhar (1,220)",
      worst: "Balangir (850)",
      trend: "Upward (+5.7%)",
      forecast: "3,300 next month"
    }
  },

  // --- KPI Cards (AI Anganwadi) ---
  smart_boards: {
    title: "Smart Boards",
    shortExplanation: "Operational digital interactive boards",
    means: "The number of active digital smart boards installed in classrooms, running interactive learning games.",
    matters: "A high count indicates greater access to modern, interactive early childhood education in rural areas.",
    uses: "Coordinates board maintenance and tracks device screen time to measure usage.",
    insights: ["240 operational smart boards.", "98% average daily hardware uptime.", "Average board usage is 4.2 hours per day."],
    action: "Deploy 20 additional boards to recently certified centers in Balangir.",
    learnMore: "Smart Boards are ruggedized, low-power displays pre-loaded with localized early learning software.",
    aiInsight: "🤖 Uptime is stable at 98%. AI suggests placing secondary solar chargers in weak-grid blocks.",
    story: "Classrooms equipped with smart boards saw child attendance increase by 30% in rural Keonjhar blocks.",
    status: "🟢 Excellent",
    statusText: "Hardware deployment is 5% ahead of schedule with high local adoption.",
    color: "#2E7D32",
    relatedKPIs: ["AI Assessments", "Model Accuracy"],
    comparative: {
      current: "240 Boards",
      previous: "235",
      target: "250",
      avg: "230",
      best: "Keonjhar (110)",
      worst: "Kalahandi (60)",
      trend: "Upward (+2.1%)",
      forecast: "260 next month"
    }
  },
  ai_assessments: {
    title: "AI Assessments",
    shortExplanation: "AI nutrition and growth evaluation logs",
    means: "The cumulative count of child growth assessments performed by the AI model using board and camera sensors.",
    matters: "Measures diagnostic output. Frequent screening ensures early detection of developmental delays.",
    uses: "Flags high-risk cases automatically and dispatches clinical follow-ups.",
    insights: ["45,210 assessments completed.", "Average screening time is under 40 seconds.", "Zero critical database lag reported."],
    action: "Increase screening frequency in blocks with high risk flags.",
    learnMore: "AI Assessments use computer vision to measure child growth parameters (height, weight, MUAC) instantly.",
    aiInsight: "🤖 High assessment density in Keonjhar helps maintain early risk detection, minimizing severe cases.",
    story: "An automated assessment correctly detected early signs of wasting in Kalahandi, initiating recovery 2 weeks early.",
    status: "🟢 Excellent",
    statusText: "Weekly screening counts are well within our target parameters.",
    color: "#2E7D32",
    relatedKPIs: ["Children Screened", "Model Accuracy"],
    comparative: {
      current: "45,210",
      previous: "43,790",
      target: "42,000",
      avg: "40,000",
      best: "Keonjhar (18,900)",
      worst: "Kalahandi (11,500)",
      trend: "Growing (+3.2%)",
      forecast: "48,000 next month"
    }
  },
  children_screened: {
    title: "Children Screened",
    shortExplanation: "Total children monitored via AI dashboard",
    means: "The total number of children registered and monitored by the AI computer vision screening platform.",
    matters: "Tracks diagnostic reach to ensure that no children in vulnerable blocks are left unmonitored.",
    uses: "Directs follow-up pediatric health checks and optimizes local center food logs.",
    insights: ["12,450 children successfully screened.", "Active digital presence in all 3 targeted zones.", "Screening logs grew by 8% this month."],
    action: "Deploy screen validation teams to remote border block centers.",
    learnMore: "Children Screened counts unique child profiles that submit regular diagnostic logs to the platform.",
    aiInsight: "🤖 Screening frequency is healthy. AI suggests scheduling quarterly calibration cycles for hardware.",
    story: "Active child tracking in Keonjhar helped raise local developmental indices by 15% over six months.",
    status: "🟢 Excellent",
    statusText: "Registration rates are fully meeting early intervention guidelines.",
    color: "#2E7D32",
    relatedKPIs: ["AI Assessments", "Model Accuracy"],
    comparative: {
      current: "12,450",
      previous: "11,800",
      target: "12,000",
      avg: "11,500",
      best: "Balangir (4,530)",
      worst: "Kalahandi (3,800)",
      trend: "Upward (+5.5%)",
      forecast: "13,000 next month"
    }
  },
  model_accuracy: {
    title: "Model Accuracy",
    shortExplanation: "AI diagnostic model precision rate",
    means: "The verified precision rate of the AI model's child wasting and growth predictions compared to clinical evaluations.",
    matters: "High accuracy ensures reliable diagnostic logs, preventing false alarms or missed cases.",
    uses: "Used to train and deploy new neural network checkpoints to the local smart boards.",
    insights: ["Model precision stands at 98.6%.", "Validation loss decreased by 8% in the latest checkpoint.", "Edge inference lag is under 15ms."],
    action: "Deploy the latest v2.4 model checkpoint to all active boards next week.",
    learnMore: "Model Accuracy is measured by comparing AI predictions against physical caliper and scale metrics.",
    aiInsight: "🤖 Model is highly stable. AI suggests adding more diverse lighting samples to the edge training set.",
    story: "Upgrading the edge camera calibration model reduced false positives by 12% in outdoor classrooms.",
    status: "🟢 Excellent",
    statusText: "Accuracy rate exceeds our pre-deployment target benchmark of 98%.",
    color: "#2E7D32",
    relatedKPIs: ["AI Assessments", "Reports Sent"],
    comparative: {
      current: "98.6%",
      previous: "98.4%",
      target: "98.0%",
      avg: "98.2%",
      best: "98.6% (Global)",
      worst: "97.8% (Low Light)",
      trend: "Improving (+0.2%)",
      forecast: "98.8% next update"
    }
  },
  ai_usage: {
    title: "AI Usage Hours",
    shortExplanation: "Classroom screen time statistics",
    means: "The average weekly screen time of interactive early childhood applications on smart boards.",
    matters: "Measures classroom engagement and ensures that the hardware is active.",
    uses: "Identifies centers with low usage rates, prompting follow-up visits.",
    insights: ["94.2 hours average weekly usage.", "Usage increased steadily since March.", "Peak usage is during morning classes."],
    action: "Deploy new interactive learning content to maintain high board usage.",
    learnMore: "Tracks device usage logs sent from edge smart boards to the central database.",
    aiInsight: "🤖 High board usage correlates with improved child attendance and cognitive scores.",
    story: "A classroom in rural Keonjhar raised its weekly usage from 60 to 95 hours after updating the game library.",
    status: "🟢 Excellent",
    statusText: "Average usage hours exceed our target benchmark of 90 hours.",
    color: "#2E7D32",
    relatedKPIs: ["Smart Boards", "Children Screened"],
    comparative: {
      current: "94.2 Hours",
      previous: "92.0",
      target: "90.0",
      avg: "91.5",
      best: "Keonjhar (96h)",
      worst: "Balangir (89h)",
      trend: "Upward (+2.4%)",
      forecast: "95h next month"
    }
  },
  reports_sent: {
    title: "Reports Sent",
    shortExplanation: "AI growth progress reports dispatched",
    means: "The number of automated child development reports sent to parents and health officers.",
    matters: "Keeps parents and health officers informed, driving community awareness.",
    uses: "Coordinates health checks and evaluates regional progress.",
    insights: ["18,900 reports sent.", "99.2% automated delivery success rate.", "Includes translation into local languages."],
    action: "Introduce automated SMS alerts to notify parents when reports are ready.",
    learnMore: "Reports are sent weekly, detailing child growth parameters and nutritional recommendations.",
    aiInsight: "🤖 Sending growth reports has shown a 15% increase in parental attendance at health camps.",
    story: "A mother in Kalahandi used the reports to adjust her child's diet, resulting in clinical recovery.",
    status: "🟢 Excellent",
    statusText: "Report dispatches are fully meeting expectations with high delivery success.",
    color: "#2E7D32",
    relatedKPIs: ["Children Screened", "AI Assessments"],
    comparative: {
      current: "18,900 Reports",
      previous: "18,100",
      target: "18,000",
      avg: "17,500",
      best: "Keonjhar (8,200)",
      worst: "Kalahandi (4,500)",
      trend: "Upward (+4.4%)",
      forecast: "19,500 next month"
    }
  },
  training_timeline: {
    title: "Capacity Training Timeline",
    shortExplanation: "Monthly capacity building progression trend",
    means: "Tracks the monthly count of Anganwadi workers who completed advanced capacity training workshops.",
    matters: "Verifies that our training program maintains steady, consistent momentum across seasons.",
    uses: "Helps schedule training sessions and allocate instructors to districts with high enrollment.",
    insights: ["June reached a peak of 85 trained workers.", "Steady upward trend from 45 in January.", "Workshop satisfaction ratings average 94.6%."],
    action: "Schedule advanced refresher modules for the January cohort next month.",
    learnMore: "Tracks monthly completions of our certified curriculum. Sessions combine offline and online learning.",
    aiInsight: "🤖 AI predicts training completion counts will cross 100 in August due to the new Kalahandi centers.",
    story: "By training 15 workers in a remote Kalahandi block, we established a localized training network that runs itself.",
    status: "🟢 Excellent",
    statusText: "Completed training sessions are fully meeting our yearly targets.",
    color: "#2E7D32",
    relatedKPIs: ["Workers Trained", "Completion Rate"],
    comparative: {
      current: "85 Workers",
      previous: "72",
      target: "80",
      avg: "68",
      best: "June (85)",
      worst: "January (45)",
      trend: "Upward (+18%)",
      forecast: "95 next month"
    }
  },
  competency_radar: {
    title: "Program Performance Across Key Areas",
    shortExplanation: "Radar overview of worker competency scores",
    means: "A radar chart evaluating average worker competency across five core domains: Teaching, Nutrition, Health, Digital, and Community.",
    matters: "Identifies operational strengths and highlights areas where curriculum updates are required.",
    uses: "Directs the development of new educational modules to strengthen weaker areas (e.g. Digital skills).",
    insights: ["Nutrition shows the highest average competency score (92%).", "Digital skills represent our primary growth area (75%).", "Community engagement is strong at 88%."],
    action: "Deploy micro-learning modules specifically targeting digital board operations.",
    learnMore: "Competency scores are evaluated through a mix of written quizzes, classroom observations, and diagnostic audits.",
    aiInsight: "🤖 Edge device analytics show that training time is highly correlated with digital competency improvements.",
    story: "Focused digital training sessions in Balangir raised average tablet usage scores by 25% within two months.",
    status: "🟡 Needs Monitoring",
    statusText: "Digital literacy scores are improving but remain below our target benchmark of 80%.",
    color: "#FFA726",
    relatedKPIs: ["Completion Rate", "Digital Modules"],
    comparative: {
      current: "84% average",
      previous: "81%",
      target: "85%",
      avg: "82%",
      best: "Nutrition (92%)",
      worst: "Digital (75%)",
      trend: "Improving (+3%)",
      forecast: "86% average next cycle"
    }
  },
  category_pie: {
    title: "Training Category Breakdown",
    shortExplanation: "Certification distribution by curriculum category",
    means: "Shows the percentage breakdown of completed certifications across our four primary modules: Hygiene, Pedagogy, Nutrition, and Tech Tools.",
    matters: "Ensures that our capacity building program covers all aspects of early childhood health and education.",
    uses: "Helps allocate training resources and coordinate schedules with local health departments.",
    insights: ["Hygiene modules constitute 30% of completed certifications.", "Pedagogy and Nutrition represent 25% each.", "Tech Tools modules make up 20% of the training output."],
    action: "Increase Pedagogy workshops in Balangir to support the new early learning standards.",
    learnMore: "Curriculum categories are designed to cover the core responsibilities of Anganwadi workers.",
    aiInsight: "🤖 AI analysis indicates that hygiene certifications have led to a 10% reduction in local center illness rates.",
    story: "Introducing clean-hands games in the Pedagogy module helped children adopt healthy habits quickly.",
    status: "🟢 Excellent",
    statusText: "Curriculum distribution is highly balanced and aligned with public health priorities.",
    color: "#2E7D32",
    relatedKPIs: ["Completion Rate", "Workers Trained"],
    comparative: {
      current: "100%",
      previous: "100%",
      target: "100%",
      avg: "100%",
      best: "Balanced Distribution",
      worst: "None",
      trend: "Stable",
      forecast: "Maintaining current ratio"
    }
  },
  leaderboard: {
    title: "District Completion Leaderboard",
    shortExplanation: "District-level worker training ranking",
    means: "Ranks districts based on the percentage of enrolled Anganwadi workers who have completed their certifications.",
    matters: "Creates healthy competition between districts and highlights administrative bottlenecks.",
    uses: "Guides the distribution of incentive awards and coordinates assistance for lower-ranking zones.",
    insights: ["Keonjhar leads the state with a 98.4% completion rate.", "Kalahandi ranks second at 96.2%.", "Balangir is third at 94.8%."],
    action: "Deploy extra tutors to Balangir to help workers complete their final modules.",
    learnMore: "Leaderboard ranks are updated weekly based on completed certifications and active enrollments.",
    aiInsight: "🤖 Keonjhar's lead is driven by high attendance in peer-led learning circles.",
    story: "Balangir's completion rate rose from 88% to 94.8% after introducing weekend makeup workshops.",
    status: "🟢 Excellent",
    statusText: "All active districts are averaging completion rates well above the 90% benchmark.",
    color: "#2E7D32",
    relatedKPIs: ["Completion Rate", "Workers Trained"],
    comparative: {
      current: "96.5% average",
      previous: "95.2%",
      target: "95.0%",
      avg: "96.5%",
      best: "Keonjhar (98.4%)",
      worst: "Balangir (94.8%)",
      trend: "Upward (+1.3%)",
      forecast: "97.5% average next month"
    }
  },
  enrollment_bar: {
    title: "Monthly Worker Enrollment",
    shortExplanation: "Monthly count of new worker registrations",
    means: "Displays the number of new Anganwadi workers entering our capacity training program each month.",
    matters: "Measures the recruitment speed and helps ensure we have enough certified staff to support new classrooms.",
    uses: "Coordinates workshop schedules and plans logistics for training materials.",
    insights: ["June saw the highest enrollment with 450 new workers.", "Steady upward trend from 250 in January.", "Average time to start the first module is under 3 days."],
    action: "Increase training capacity in Kalahandi to accommodate the upcoming cohort.",
    learnMore: "Enrollment tracks new registrations. Registered workers gain access to our digital learning portal.",
    aiInsight: "🤖 AI predicts enrollment will stabilize at 350 per month as coverage targets are met in active blocks.",
    story: "Partnering with local colleges helped double new volunteer registrations in rural blocks.",
    status: "🟢 Excellent",
    statusText: "Enrollment velocity is fully meeting our scaling goals.",
    color: "#2E7D32",
    relatedKPIs: ["Workers Trained", "Completion Rate"],
    comparative: {
      current: "450 Workers",
      previous: "410",
      target: "400",
      avg: "341",
      best: "June (450)",
      worst: "January (250)",
      trend: "Upward (+9.7%)",
      forecast: "420 next month"
    }
  },
  calendar: {
    title: "Workshop Matrix Scheduler",
    shortExplanation: "Calendar of scheduled training sessions",
    means: "An interactive calendar display highlighting dates with scheduled workshops, webinars, and field evaluations.",
    matters: "Ensures transparent scheduling and helps volunteers plan their visits to active centers.",
    uses: "Coordinates trainer assignments and schedules device calibration audits.",
    insights: ["6 major training sessions scheduled for July.", "Session attendance averages 95.4%.", "Includes 2 digital module webinars."],
    action: "Schedule a makeup webinar for workers who missed the MUAC calibration session.",
    learnMore: "The calendar displays active sessions. Hovering over active dates reveals workshop details.",
    aiInsight: "🤖 Scheduling mid-week sessions has shown a 10% increase in attendance compared to weekends.",
    story: "Moving webinars to Wednesday afternoons helped double attendance in rural Kalahandi blocks.",
    status: "🟢 Excellent",
    statusText: "All sessions are fully booked with high worker engagement.",
    color: "#2E7D32",
    relatedKPIs: ["Workers Trained", "Digital Modules"],
    comparative: {
      current: "6 Sessions",
      previous: "5",
      target: "6",
      avg: "5",
      best: "July 15 (100% attendance)",
      worst: "July 3 (88% attendance)",
      trend: "Stable",
      forecast: "6 sessions scheduled next month"
    }
  },
  anomalies_line: {
    title: "Live Anomalies Tracker",
    shortExplanation: "Diurnal trend of AI malnutrition anomalies",
    means: "Tracks the number of severe growth or malnutrition anomalies detected by the AI model over a 24-hour cycle.",
    matters: "Enables instant response to critical malnutrition cases and system alerts.",
    uses: "Triggers emergency medical dispatches and audits local diagnostic logs.",
    insights: ["Alerts peaked at 29 during afternoon screenings.", "Steady baseline during early morning hours.", "98.5% of alerts resolved within 4 hours."],
    action: "Optimize staff schedules to ensure high coverage during peak screening hours.",
    learnMore: "This line chart tracks real-time alert flags. Anomalies represent significant deviations from standard growth curves.",
    aiInsight: "🤖 AI recommends increasing screening frequency in blocks showing recurring afternoon alerts.",
    story: "Automated alerts helped locate and resolve a severe case in Patnagarh within two hours of screening.",
    status: "🟡 Needs Monitoring",
    statusText: "Afternoon alerts are rising, requiring careful follow-ups in Patnagarh.",
    color: "#FFA726",
    relatedKPIs: ["AI Assessments", "Model Accuracy"],
    comparative: {
      current: "24 Alerts avg",
      previous: "22",
      target: "20",
      avg: "20",
      best: "04:00 (18 alerts)",
      worst: "16:00 (29 alerts)",
      trend: "Slightly Upward",
      forecast: "22 alerts average next week"
    }
  },
  confidence_gauge: {
    title: "Model Confidence Meter",
    shortExplanation: "AI diagnostic model validation score",
    means: "A gauge display tracking the model's confidence and validation accuracy score in the current reporting cycle.",
    matters: "High confidence scores ensure that the AI diagnostic logs are highly reliable and actionable.",
    uses: "Used to audit edge diagnostics and determine if a new model version is ready for deployment.",
    insights: ["Model accuracy is stable at 98.6%.", "Validation score remained above 98% throughout the quarter.", "Edge inference lag is under 15ms."],
    action: "Deploy the v2.5 model checkpoint to all active classrooms next month.",
    learnMore: "Confidence scores measure precision against verified clinical standards in controlled validation sets.",
    aiInsight: "🤖 The model shows exceptional stability. AI suggests incorporating more low-light samples to train for evening classes.",
    story: "Calibrating the edge lens models helped raise validation accuracy by 0.4% in outdoor settings.",
    status: "🟢 Excellent",
    statusText: "Accuracy remains well above the 98% target benchmark.",
    color: "#2E7D32",
    relatedKPIs: ["Model Accuracy", "AI Assessments"],
    comparative: {
      current: "98.6%",
      previous: "98.4%",
      target: "98.0%",
      avg: "98.2%",
      best: "Keonjhar (98.8%)",
      worst: "Balangir (98.1%)",
      trend: "Upward (+0.2%)",
      forecast: "98.8% next update"
    }
  },
  risk_pie: {
    title: "Risk Category Segment",
    shortExplanation: "Malnutrition risk distribution of screened children",
    means: "Displays the percentage distribution of screened children across three risk categories: Low, Moderate, and High Risk.",
    matters: "Highlights the clinical state of local children and helps evaluate the program's overall impact.",
    uses: "Directs medical dispatches and emergency supplies to areas with high risk percentages.",
    insights: ["78% of screened children are Low Risk.", "Moderate Risk segment stands at 16%.", "High Risk cohort is limited to 6%."],
    action: "Deploy localized clinical counseling to families in the Moderate Risk segment.",
    learnMore: "Risk segments are classified based on WHO weight-for-height and MUAC parameters.",
    aiInsight: "🤖 Sourcing high-protein supplements locally helped reduce the High Risk segment by 2% in Kalahandi.",
    story: "A remote village in Kalahandi reduced its High Risk percentage from 15% to 5% within two cycles.",
    status: "🟢 Excellent",
    statusText: "High Risk counts are at an all-time low of 6% across all active blocks.",
    color: "#2E7D32",
    relatedKPIs: ["Active Beneficiaries", "Recovery Rate"],
    comparative: {
      current: "6% High Risk",
      previous: "8%",
      target: "5%",
      avg: "6.5%",
      best: "Keonjhar (4%)",
      worst: "Balangir (8%)",
      trend: "Downward (-2%)",
      forecast: "5% high risk next month"
    }
  },
  convergence_line: {
    title: "Accuracy Convergence Trend",
    shortExplanation: "AI training epoch accuracy timeline",
    means: "Tracks the precision improvement of the AI diagnostic model over training epochs before deployment.",
    matters: "Ensures the model has converged properly during training, preventing diagnostic bias.",
    uses: "Used by the engineering team to audit training checkpoints and approve models for release.",
    insights: ["Reached 98.6% accuracy at Epoch 50.", "Validation loss decreased steadily.", "Convergence path is clean and stable."],
    action: "Deploy the Epoch 50 checkpoint to active classrooms next week.",
    learnMore: "Tracks the convergence of the loss function during model training on validation datasets.",
    aiInsight: "🤖 Smooth convergence trend indicates that the model is highly durable and free of overfitting.",
    story: "Optimizing the validation dataset helped accelerate training convergence by 15 epochs.",
    status: "🟢 Excellent",
    statusText: "Training convergence is highly stable with zero overfitting flags.",
    color: "#2E7D32",
    relatedKPIs: ["Model Accuracy", "Confidence Meter"],
    comparative: {
      current: "98.6%",
      previous: "97.8%",
      target: "98.0%",
      avg: "98.2%",
      best: "Epoch 50 (98.6%)",
      worst: "Epoch 10 (92.4%)",
      trend: "Upward (+6.2 pts)",
      forecast: "98.8% expected next version"
    }
  },
  scatter_plot: {
    title: "Assessments Scatter Plot",
    shortExplanation: "AI screen counts vs. precision mapping",
    means: "Maps diagnostic precision scores against assessment counts across various Anganwadi centers.",
    matters: "Proves that accuracy remains high and stable even at centers with high screening volumes.",
    uses: "Identifies centers with low precision outliers, triggering calibration audits.",
    insights: ["Precision remains above 96% even at high volumes.", "Tight cluster shows excellent model consistency.", "No severe outliers detected."],
    action: "Perform a routine camera check at centers displaying below 94% precision.",
    learnMore: "Dots represent individual centers. X-axis shows assessment counts, Y-axis shows precision.",
    aiInsight: "🤖 Model consistency is high. AI recommends monthly edge hardware audits to sustain scores.",
    story: "Visualizing the scatter plot helped spot a miscalibrated camera in Balangir, resolving a local accuracy dip.",
    status: "🟢 Excellent",
    statusText: "Center diagnostics are tightly clustered in the high-precision quadrant.",
    color: "#2E7D32",
    relatedKPIs: ["Model Accuracy", "AI Assessments"],
    comparative: {
      current: "98.6% max",
      previous: "98.4%",
      target: "98.0%",
      avg: "96.5%",
      best: "Center 95 (98.6%)",
      worst: "Center 10 (88.0%)",
      trend: "Stable",
      forecast: "Maintaining current distribution"
    }
  },
  feature_weights: {
    title: "Diagnostic Feature Weights",
    shortExplanation: "AI diagnostic model variable weights",
    means: "Ranks the variables (MUAC, Height, Weight, Diet Log) based on their influence on the AI model's risk predictions.",
    matters: "Provides diagnostic transparency, showing doctors which features drive risk classifications.",
    uses: "Guides field screening protocols, highlighting the need to prioritize MUAC and height measurements.",
    insights: ["MUAC is the most critical variable (94% weight).", "Height and weight represent 86% and 82% respectively.", "Diet Logs contribute 65% of risk weight."],
    action: "Reinforce MUAC measurement accuracy training in all active workshops.",
    learnMore: "Feature weights represent SHAP values computed during AI model validation cycles.",
    aiInsight: "🤖 MUAC dominance aligns with global health consensus on early wasting detection.",
    story: "Prioritizing MUAC diagnostics helped speed up screenings by 30% in remote Kalahandi centers.",
    status: "🟢 Excellent",
    statusText: "Feature importance is fully aligned with established pediatric guidelines.",
    color: "#2E7D32",
    relatedKPIs: ["Model Accuracy", "Completion Rate"],
    comparative: {
      current: "MUAC (94%)",
      previous: "MUAC (93%)",
      target: "Consistent",
      avg: "Clinical standards",
      best: "MUAC",
      worst: "Diet Log",
      trend: "Stable",
      forecast: "Current weights verified"
    }
  }
};

function WidgetSlideOver({ widgetId, onClose, activeDistrict, onFilterDistrict, onSelectWidgetId }) {
  const metadata = WIDGET_METADATA_MAP[widgetId];
  if (!metadata) return null;

  const handleDownload = (format) => {
    alert(`Exporting ${metadata.title} report in ${format} format...`);
  };

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 99999, display: 'flex', justifyContent: 'flex-end' }}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: '#0f172a',
          cursor: 'pointer'
        }}
      />
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '520px',
          height: '100%',
          backgroundColor: '#ffffff',
          boxShadow: '-10px 0 30px rgba(15, 23, 42, 0.15)',
          display: 'flex',
          flexDirection: 'column',
          zIndex: 100000,
          fontFamily: "'Plus Jakarta Sans', sans-serif"
        }}
      >
        <div style={{
          padding: '24px',
          borderBottom: '1px solid #e2e8f0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          backgroundColor: '#f8fafc'
        }}>
          <div>
            <h2 style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', margin: 0 }}>{metadata.title}</h2>
            <span style={{ fontSize: '12px', color: '#64748b' }}>{metadata.shortExplanation}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{
              padding: '4px 10px',
              borderRadius: '99px',
              fontSize: '11px',
              fontWeight: 700,
              backgroundColor: metadata.status.includes('Excellent') ? '#ecfdf5' : '#fff7ed',
              color: metadata.status.includes('Excellent') ? '#047857' : '#c2410c',
              border: metadata.status.includes('Excellent') ? '1px solid #a7f3d0' : '1px solid #fed7aa'
            }}>
              {metadata.status}
            </span>
            <button onClick={onClose} style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#64748b',
              padding: '6px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: '#e2e8f0'
            }}>
              <X size={16} />
            </button>
          </div>
        </div>

        <div style={{ padding: '24px', overflowY: 'auto', flex: 1, display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div>
            <h3 style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#64748b', margin: '0 0 10px 0', fontWeight: 700 }}>📖 Understanding this Metric</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '14px', lineHeight: '1.6', color: '#334155' }}>
              <p style={{ margin: 0 }}><strong>What this means:</strong> {metadata.means}</p>
              <p style={{ margin: 0 }}><strong>Why it matters:</strong> {metadata.matters}</p>
              <p style={{ margin: 0 }}><strong>How NutriNova uses it:</strong> {metadata.howUsed}</p>
            </div>
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid #f1f5f9', margin: 0 }} />

          <div>
            <h3 style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#64748b', margin: '0 0 12px 0', fontWeight: 700 }}>View by District</h3>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {[
                { label: 'Odisha Overall', val: 'All' },
                { label: 'Keonjhar', val: 'Kendujhar' },
                { label: 'Balangir', val: 'Balangir' },
                { label: 'Kalahandi', val: 'Kalahandi' }
              ].map((dist) => (
                <button
                  key={dist.val}
                  onClick={() => onFilterDistrict(dist.val)}
                  style={{
                    padding: '8px 16px',
                    borderRadius: '8px',
                    fontSize: '13px',
                    fontWeight: 600,
                    border: '1px solid',
                    borderColor: activeDistrict === dist.val ? '#10b981' : '#cbd5e1',
                    backgroundColor: activeDistrict === dist.val ? '#ecfdf5' : '#ffffff',
                    color: activeDistrict === dist.val ? '#047857' : '#475569',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                >
                  {dist.label}
                </button>
              ))}
            </div>
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid #f1f5f9', margin: 0 }} />

          <div>
            <h3 style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#64748b', margin: '0 0 12px 0', fontWeight: 700 }}>Comparative Analysis</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
              {[
                { label: 'Current Month', value: metadata.comparative.current },
                { label: 'Previous Month', value: metadata.comparative.previous },
                { label: 'Target Value', value: metadata.comparative.target },
                { label: 'State Average', value: metadata.comparative.avg },
                { label: 'Best Performing', value: metadata.comparative.best },
                { label: 'Lowest Performing', value: metadata.comparative.worst },
                { label: 'Trend Direction', value: metadata.comparative.trend },
                { label: 'AI Forecast', value: metadata.comparative.forecast }
              ].map((comp, idx) => (
                <div key={idx} style={{ padding: '10px 14px', borderRadius: '8px', backgroundColor: '#f8fafc', border: '1px solid #f1f5f9' }}>
                  <div style={{ fontSize: '11px', color: '#64748b', fontWeight: 600 }}>{comp.label}</div>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: '#0f172a', marginTop: '4px' }}>{comp.value}</div>
                </div>
              ))}
            </div>
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid #f1f5f9', margin: 0 }} />

          <div style={{
            padding: '16px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, rgba(16,185,129,0.06) 0%, rgba(99,102,241,0.06) 100%)',
            border: '1px solid rgba(16,185,129,0.15)',
            fontSize: '14px',
            lineHeight: '1.6',
            color: '#334155'
          }}>
            <strong style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#059669', marginBottom: '6px' }}>
              <Sparkles size={16} /> AI Insight
            </strong>
            {metadata.aiInsight}
          </div>

          <div style={{
            padding: '16px',
            borderRadius: '12px',
            backgroundColor: '#f0fdf4',
            border: '1px solid #bbf7d0',
            fontSize: '14px',
            lineHeight: '1.6',
            color: '#15803d'
          }}>
            <strong style={{ display: 'block', marginBottom: '6px', color: '#16a34a' }}>Real World Impact</strong>
            {metadata.story}
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid #f1f5f9', margin: 0 }} />

          <div>
            <h3 style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#64748b', margin: '0 0 10px 0', fontWeight: 700 }}>Key Observations & Action Items</h3>
            <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '14px', color: '#334155', lineHeight: '1.6', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {metadata.insights.map((ins, i) => (
                <li key={i}>{ins}</li>
              ))}
            </ul>
            <div style={{ marginTop: '16px', padding: '12px 16px', borderRadius: '8px', backgroundColor: '#fef2f2', border: '1px solid #fee2e2', fontSize: '13px', color: '#991b1b', lineHeight: '1.5' }}>
              <strong>Recommended Action:</strong> {metadata.action}
            </div>
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid #f1f5f9', margin: 0 }} />

          <div>
            <h3 style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#64748b', margin: '0 0 10px 0', fontWeight: 700 }}>Color Codes & Status Indicators</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', fontSize: '11px', fontWeight: 600 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#2E7D32' }} />
                <span style={{ color: '#475569' }}>Green: Healthy Progress</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#FFA726' }} />
                <span style={{ color: '#475569' }}>Orange: Needs Attention</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#ef4444' }} />
                <span style={{ color: '#475569' }}>Red: Critical Thresholds</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#3b82f6' }} />
                <span style={{ color: '#475569' }}>Blue: Operational Feeds</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#8b5cf6' }} />
                <span style={{ color: '#475569' }}>Purple: AI Predictions</span>
              </div>
            </div>
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid #f1f5f9', margin: 0 }} />

          <div>
            <h3 style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#64748b', margin: '0 0 10px 0', fontWeight: 700 }}>Related KPIs</h3>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {metadata.relatedKPIs.map((kpiName) => {
                const kpiId = Object.keys(WIDGET_METADATA_MAP).find(k => WIDGET_METADATA_MAP[k].title === kpiName);
                return (
                  <button
                    key={kpiName}
                    onClick={() => kpiId && onSelectWidgetId(kpiId)}
                    disabled={!kpiId}
                    style={{
                      padding: '8px 14px',
                      borderRadius: '8px',
                      fontSize: '12px',
                      fontWeight: 700,
                      border: '1px solid #e2e8f0',
                      backgroundColor: '#f8fafc',
                      color: kpiId ? '#3b82f6' : '#94a3b8',
                      cursor: kpiId ? 'pointer' : 'default',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}
                  >
                    {kpiName} &rarr;
                  </button>
                );
              })}
            </div>
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid #f1f5f9', margin: 0 }} />

          <div>
            <h3 style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#64748b', margin: '0 0 10px 0', fontWeight: 700 }}>Download & Exports</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
              <button onClick={() => handleDownload('PDF')} style={{ display: 'flex', alignItems: 'center', justifyItems: 'center', justifyContent: 'center', gap: '8px', padding: '10px', border: '1px solid #e2e8f0', borderRadius: '8px', background: '#ffffff', cursor: 'pointer', fontSize: '12px', fontWeight: 700, color: '#334155' }}>
                <FileText size={14} /> Export PDF
              </button>
              <button onClick={() => handleDownload('CSV')} style={{ display: 'flex', alignItems: 'center', justifyItems: 'center', justifyContent: 'center', gap: '8px', padding: '10px', border: '1px solid #e2e8f0', borderRadius: '8px', background: '#ffffff', cursor: 'pointer', fontSize: '12px', fontWeight: 700, color: '#334155' }}>
                <FileSpreadsheet size={14} /> Export CSV
              </button>
              <button onClick={() => window.print()} style={{ display: 'flex', alignItems: 'center', justifyItems: 'center', justifyContent: 'center', gap: '8px', padding: '10px', border: '1px solid #e2e8f0', borderRadius: '8px', background: '#ffffff', cursor: 'pointer', fontSize: '12px', fontWeight: 700, color: '#334155' }}>
                <Printer size={14} /> Print Section
              </button>
              <button onClick={() => { navigator.clipboard.writeText(window.location.href); alert('Dashboard snapshot link copied to clipboard!'); }} style={{ display: 'flex', alignItems: 'center', justifyItems: 'center', justifyContent: 'center', gap: '8px', padding: '10px', border: '1px solid #e2e8f0', borderRadius: '8px', background: '#ffffff', cursor: 'pointer', fontSize: '12px', fontWeight: 700, color: '#334155' }}>
                <Share2 size={14} /> Share Snapshot
              </button>
            </div>
          </div>

        </div>

        <div style={{
          padding: '16px 24px',
          borderTop: '1px solid #e2e8f0',
          backgroundColor: '#f8fafc',
          display: 'flex',
          flexDirection: 'column',
          gap: '4px',
          fontSize: '10px',
          color: '#94a3b8',
          fontWeight: 600
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Data Source: NutriNova Central Monitoring Platform</span>
            <span>Last Updated: Live</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>AI Confidence: 98.6%</span>
            <span>Reporting Period: Current Month</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// ─── MASTER PUBLIC ANALYTICS DASHBOARD PAGE ───────────────────────
export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('basket');
  const [selectedWidgetId, setSelectedWidgetId] = useState(null);
  const [hoveredMapDistrict, setHoveredMapDistrict] = useState(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });



  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setTooltipPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  const activeDistrictDetails = {
    Kendujhar: {
      name: 'Keonjhar',
      children: 4120,
      kits: 29200,
      recovery: 95.8,
      anganwadis: 342,
      status: 'Healthy'
    },
    Balangir: {
      name: 'Balangir',
      children: 4530,
      kits: 32000,
      recovery: 92.4,
      anganwadis: 380,
      status: 'Attention Required'
    },
    Kalahandi: {
      name: 'Kalahandi',
      children: 3800,
      kits: 28000,
      recovery: 94.4,
      anganwadis: 325,
      status: 'Healthy'
    }
  };



  // Filters State
  const [filters, setFilters] = useState({
    district: 'All',
    block: 'All',
    village: 'All',
    year: '2026',
    month: 'All',
    gender: 'All',
    ageGroup: 'All',
    searchQuery: ''
  });

  const handleFilterChange = (field, val) => {
    setFilters(prev => ({ ...prev, [field]: val }));
  };

  const spotlightDistrict = filters.district !== 'All' ? filters.district : 'Kendujhar';
  const spotlightData = activeDistrictDetails[spotlightDistrict] || activeDistrictDetails.Kendujhar;

  // Mocked Metrics dataset dynamically adjusted for interactive demonstration
  const [kpis, setKpis] = useState({
    families: 15240,
    kits: 89120,
    districts: 3,
    recovery: 94.2,
    active: 5420,
    growth: 12.4
  });

  // Re-compute stats on filter tweaks to simulate live filters
  useEffect(() => {
    const seed = filters.district.length + filters.month.length + filters.year.length;
    setKpis({
      families: 12000 + (seed * 480),
      kits: 75000 + (seed * 1230),
      districts: filters.district === 'All' ? 3 : 1,
      recovery: parseFloat((90.5 + (seed * 0.4) % 9).toFixed(1)),
      active: 4000 + (seed * 210),
      growth: parseFloat((8.2 + (seed * 0.7) % 6).toFixed(1))
    });
  }, [filters]);

  // District Hover details for Odisha SVG map
  const odishaDistrictStats = {
    Kendujhar: { children: 4120, kits: 29200, recovery: 95.8, active: 85 },
    Balangir: { children: 4530, kits: 32000, recovery: 92.4, active: 110 },
    Kalahandi: { children: 3800, kits: 28000, recovery: 94.4, active: 98 }
  };

  const handleHoverDistrictOnMap = (name) => {
    setHoveredMapDistrict(name || null);
  };

  const currentMapStats = hoveredMapDistrict && odishaDistrictStats[hoveredMapDistrict]
    ? odishaDistrictStats[hoveredMapDistrict]
    : { children: 12450, kits: 89200, recovery: 94.2, active: 293 };

  return (
    <>
      <Navbar />
      
      <main 
        className="public-analytics-wrapper"
        style={{
          backgroundImage: 
            activeTab === 'basket' ? 'linear-gradient(rgba(255, 255, 255, 0.08), rgba(240, 253, 244, 0.12)), url(/vegbasket.jpg)' :
            activeTab === 'training' ? 'linear-gradient(rgba(255, 255, 255, 0.08), rgba(240, 253, 244, 0.12)), url(/school.jpg)' :
            'linear-gradient(rgba(255, 255, 255, 0.08), rgba(240, 253, 244, 0.12)), url(/aischool.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center center',
          backgroundRepeat: 'no-repeat',
          backgroundAttachment: 'fixed',
          minHeight: '100vh',
          transition: 'background-image 0.5s ease-in-out'
        }}
      >
        <div className="organic-bg-blob-1" />
        <div className="organic-bg-blob-2" />

        <div className="dashboard-glass-board">
          
          {/* 1. Global Header Area */}
          <header className="db-global-header">
            <div className="db-title-area">
              <h1>Public Impact Dashboard</h1>
              <p>Live insights from NutriNova nutrition, training, and AI programs across Odisha.</p>
            </div>
            
            <div className="db-header-actions" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
              <LiveClock />
              <LiveStatusIndicator />
              <SystemHealthBadge />
              <WeatherWidget />
              <LastUpdated />
            </div>
          </header>

          {/* 2. Top Tabs Panel */}
          <nav className="db-tabs-container">
            <div className="db-tabs-list">
              <button 
                className={`db-tab-btn ${activeTab === 'basket' ? 'active' : ''}`}
                onClick={() => setActiveTab('basket')}
              >
                <Heart size={16} />
                Nutrition Basket
              </button>
              <button 
                className={`db-tab-btn ${activeTab === 'training' ? 'active' : ''}`}
                onClick={() => setActiveTab('training')}
              >
                <BookOpen size={16} />
                Anganwadi Training
              </button>
              <button 
                className={`db-tab-btn ${activeTab === 'ai' ? 'active' : ''}`}
                onClick={() => setActiveTab('ai')}
              >
                <Cpu size={16} />
                AI Anganwadi
              </button>
            </div>
          </nav>

          {/* 3. Filter Bar Panel */}
          <section className="db-filter-bar">
            <div className="filter-search-box">
              <Search size={16} color="#94a3b8" />
              <input 
                type="text" 
                placeholder="Search district..." 
                value={filters.searchQuery}
                onChange={(e) => handleFilterChange('searchQuery', e.target.value)}
              />
            </div>
            
            <div className="filter-input-group">
              <label>District</label>
              <select className="filter-select" value={filters.district} onChange={(e) => handleFilterChange('district', e.target.value)}>
                <option value="All">All Districts</option>
                <option value="Kendujhar">Keonjhar</option>
                <option value="Balangir">Balangir</option>
                <option value="Kalahandi">Kalahandi</option>
              </select>
            </div>

            <div className="filter-input-group">
              <label>Block</label>
              <select className="filter-select" value={filters.block} onChange={(e) => handleFilterChange('block', e.target.value)}>
                <option value="All">All Blocks</option>
                <option value="Banspal">Banspal</option>
                <option value="Patnagarh">Patnagarh</option>
                <option value="Dharamgarh">Dharamgarh</option>
              </select>
            </div>

            <div className="filter-input-group">
              <label>Village</label>
              <select className="filter-select" value={filters.village} onChange={(e) => handleFilterChange('village', e.target.value)}>
                <option value="All">All Villages</option>
                <option value="Gopalpur">Gopalpur</option>
                <option value="Salipur">Salipur</option>
                <option value="Karanjia">Karanjia</option>
              </select>
            </div>

            <div className="filter-input-group">
              <label>Year</label>
              <select className="filter-select" value={filters.year} onChange={(e) => handleFilterChange('year', e.target.value)}>
                <option value="2026">2026</option>
                <option value="2025">2025</option>
              </select>
            </div>

            <div className="filter-input-group">
              <label>Month</label>
              <select className="filter-select" value={filters.month} onChange={(e) => handleFilterChange('month', e.target.value)}>
                <option value="All">All Months</option>
                <option value="Jan">January</option>
                <option value="Feb">February</option>
                <option value="Mar">March</option>
                <option value="Apr">April</option>
                <option value="May">May</option>
                <option value="Jun">June</option>
              </select>
            </div>

            <div className="filter-input-group">
              <label>Gender</label>
              <select className="filter-select" value={filters.gender} onChange={(e) => handleFilterChange('gender', e.target.value)}>
                <option value="All">All Genders</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>

            <div className="filter-input-group">
              <label>Age Group</label>
              <select className="filter-select" value={filters.ageGroup} onChange={(e) => handleFilterChange('ageGroup', e.target.value)}>
                <option value="All">All Ages</option>
                <option value="0-6m">0-6 Months</option>
                <option value="6-24m">6-24 Months</option>
                <option value="2-5y">2-5 Years</option>
              </select>
            </div>
          </section>

          {/* 4. Interactive Workspace Layout */}
          <div className="dashboard-workspace-grid">
            
            {/* Left Primary Panels */}
            <div className="dashboard-primary-panel">
              
              <AnimatePresence mode="wait">
                
                {/* TAB 1: NUTRITION BASKET */}
                {activeTab === 'basket' && (
                  <motion.div
                    key="basket"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35 }}
                    style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}
                  >
                    {/* KPI cards */}
                    <div className="kpi-cards-grid">
                      <div className="kpi-card" onClick={() => setSelectedWidgetId('families')} style={{ cursor: 'pointer' }}>
                        <div className="kpi-header">
                          <span className="kpi-title">Families Supported</span>
                          <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                            <span className="help-icon-tooltip-wrapper" title="Tracks the total number of families receiving active support" style={{ color: '#94a3b8', cursor: 'help' }} onClick={(e) => { e.stopPropagation(); setSelectedWidgetId('families'); }}><Info size={12} /></span>
                            <span className="kpi-icon-wrapper"><Users size={16} /></span>
                          </div>
                        </div>
                        <div className="kpi-value">
                          <CountUp end={kpis.families} />
                        </div>
                        <div className="kpi-trend up">
                          +12% vs last month
                          <Sparkline data={[140, 145, 142, 150, 158, 165]} />
                        </div>
                      </div>

                      <div className="kpi-card" onClick={() => setSelectedWidgetId('kits')} style={{ cursor: 'pointer' }}>
                        <div className="kpi-header">
                          <span className="kpi-title">Kits Distributed</span>
                          <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                            <span className="help-icon-tooltip-wrapper" title="Tracks high-protein nutrition basket distributions" style={{ color: '#94a3b8', cursor: 'help' }} onClick={(e) => { e.stopPropagation(); setSelectedWidgetId('kits'); }}><Info size={12} /></span>
                            <span className="kpi-icon-wrapper"><Heart size={16} /></span>
                          </div>
                        </div>
                        <div className="kpi-value">
                          <CountUp end={kpis.kits} />
                        </div>
                        <div className="kpi-trend up">
                          +8.4% growth rate
                          <Sparkline data={[60, 68, 72, 75, 82, 89]} />
                        </div>
                      </div>

                      <div className="kpi-card" onClick={() => setSelectedWidgetId('districts')} style={{ cursor: 'pointer' }}>
                        <div className="kpi-header">
                          <span className="kpi-title">District Coverage</span>
                          <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                            <span className="help-icon-tooltip-wrapper" title="Number of active rural healthcare zones" style={{ color: '#94a3b8', cursor: 'help' }} onClick={(e) => { e.stopPropagation(); setSelectedWidgetId('districts'); }}><Info size={12} /></span>
                            <span className="kpi-icon-wrapper"><MapPin size={16} /></span>
                          </div>
                        </div>
                        <div className="kpi-value">
                          <CountUp end={kpis.districts} />
                        </div>
                        <div className="kpi-trend neutral">
                          Key regional zones
                          <Sparkline data={[3, 3, 3, 3, 3, 3]} color="#64748b" />
                        </div>
                      </div>

                      <div className="kpi-card" onClick={() => setSelectedWidgetId('recovery')} style={{ cursor: 'pointer' }}>
                        <div className="kpi-header">
                          <span className="kpi-title">Recovery Rate</span>
                          <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                            <span className="help-icon-tooltip-wrapper" title="Percentage of children completing recovery successfully" style={{ color: '#94a3b8', cursor: 'help' }} onClick={(e) => { e.stopPropagation(); setSelectedWidgetId('recovery'); }}><Info size={12} /></span>
                            <span className="kpi-icon-wrapper"><CheckCircle2 size={16} /></span>
                          </div>
                        </div>
                        <div className="kpi-value">
                          <CountUp end={kpis.recovery} suffix="%" decimals={1} />
                        </div>
                        <div className="kpi-trend up">
                          +2.1% improvement
                          <Sparkline data={[89, 91, 90, 92, 93, 94.2]} />
                        </div>
                      </div>

                      <div className="kpi-card" onClick={() => setSelectedWidgetId('active')} style={{ cursor: 'pointer' }}>
                        <div className="kpi-header">
                          <span className="kpi-title">Active Beneficiaries</span>
                          <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                            <span className="help-icon-tooltip-wrapper" title="Total active child and maternal registrations" style={{ color: '#94a3b8', cursor: 'help' }} onClick={(e) => { e.stopPropagation(); setSelectedWidgetId('active'); }}><Info size={12} /></span>
                            <span className="kpi-icon-wrapper"><Activity size={16} /></span>
                          </div>
                        </div>
                        <div className="kpi-value">
                          <CountUp end={kpis.active} />
                        </div>
                        <div className="kpi-trend down">
                          -4% severe flags
                          <Sparkline data={[62, 59, 58, 56, 55, 54]} color="#dc2626" />
                        </div>
                      </div>

                      <div className="kpi-card" onClick={() => setSelectedWidgetId('growth')} style={{ cursor: 'pointer' }}>
                        <div className="kpi-header">
                          <span className="kpi-title">Monthly Growth</span>
                          <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                            <span className="help-icon-tooltip-wrapper" title="Month-on-month program acceleration rate" style={{ color: '#94a3b8', cursor: 'help' }} onClick={(e) => { e.stopPropagation(); setSelectedWidgetId('growth'); }}><Info size={12} /></span>
                            <span className="kpi-icon-wrapper"><Sparkles size={16} /></span>
                          </div>
                        </div>
                        <div className="kpi-value">
                          <CountUp end={kpis.growth} suffix="%" decimals={1} />
                        </div>
                        <div className="kpi-trend up">
                          +1.8% acceleration
                          <Sparkline data={[10, 11, 10.5, 11.2, 12, 12.4]} />
                        </div>
                      </div>
                    </div>

                    {/* Interactive Odisha Map card */}
                    <div className="chart-card odisha-map-card" onClick={() => setSelectedWidgetId('map')} style={{ cursor: 'pointer' }}>
                      <div className="chart-card-header">
                        <span className="chart-card-title"><Map size={18} /> Regional Coverage (Interactive Odisha Map)</span>
                        <div className="chart-controls" style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                          <span className="help-icon-tooltip-wrapper" title="Geographic mapping of beneficiary indices" style={{ color: '#94a3b8', cursor: 'help' }} onClick={(e) => { e.stopPropagation(); setSelectedWidgetId('map'); }}><Info size={12} /></span>
                          <button className="chart-control-btn" onClick={(e) => { e.stopPropagation(); setSelectedWidgetId('map'); }}><Maximize2 size={13} /></button>
                        </div>
                      </div>
                      <div className="chart-content-wrapper">
                        <div className="odisha-map-container" style={{ position: 'relative', width: '100%' }}>
                          
                          <div 
                            className="map-svg-wrapper" 
                            onMouseMove={handleMouseMove} 
                            style={{ position: 'relative' }}
                          >
                            <OdishaSVG 
                              selectedDistrict={filters.district}
                              onSelectDistrict={(name) => handleFilterChange('district', name === filters.district ? 'All' : name)}
                              hoveredDistrict={hoveredMapDistrict}
                              onHoverDistrict={handleHoverDistrictOnMap}
                            />
                            
                            {/* Centered Legend below the map */}
                            <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '16px', marginTop: '16px', fontSize: '11px', fontWeight: 700 }}>
                              <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#1e293b' }}>
                                <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#22c55e', display: 'inline-block' }} />
                                Balangir (Green)
                              </span>
                              <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#1e293b' }}>
                                <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#fbbf24', display: 'inline-block' }} />
                                Keonjhar (Yellow)
                              </span>
                              <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#1e293b' }}>
                                <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#c084fc', display: 'inline-block' }} />
                                Kalahandi (Lavender)
                              </span>
                              <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#64748b' }}>
                                <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', display: 'inline-block' }} />
                                Other Districts
                              </span>
                            </div>

                            {/* Hover Premium Tooltip */}
                            {hoveredMapDistrict && activeDistrictDetails[hoveredMapDistrict] && (
                              <div 
                                style={{
                                  position: 'absolute',
                                  left: `${tooltipPos.x + 15}px`,
                                  top: `${tooltipPos.y + 15}px`,
                                  background: 'rgba(15, 23, 42, 0.95)',
                                  backdropFilter: 'blur(8px)',
                                  border: '1px solid rgba(255, 255, 255, 0.1)',
                                  borderRadius: '12px',
                                  padding: '12px 16px',
                                  boxShadow: '0 10px 25px rgba(0, 0, 0, 0.25)',
                                  color: '#ffffff',
                                  zIndex: 100,
                                  pointerEvents: 'none',
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '6px',
                                  fontSize: '11px',
                                  minWidth: '180px'
                                }}
                              >
                                <div style={{ fontSize: '13px', fontWeight: 800, borderBottom: '1px solid rgba(255, 255, 255, 0.15)', paddingBottom: '4px', color: '#10b981' }}>
                                  {activeDistrictDetails[hoveredMapDistrict].name}
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                  <span style={{ color: '#94a3b8' }}>Children:</span>
                                  <span style={{ fontWeight: 700 }}>{activeDistrictDetails[hoveredMapDistrict].children.toLocaleString()}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                  <span style={{ color: '#94a3b8' }}>Kits:</span>
                                  <span style={{ fontWeight: 700 }}>{activeDistrictDetails[hoveredMapDistrict].kits.toLocaleString()}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                  <span style={{ color: '#94a3b8' }}>Recovery Rate:</span>
                                  <span style={{ fontWeight: 700, color: '#10b981' }}>{activeDistrictDetails[hoveredMapDistrict].recovery}%</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                  <span style={{ color: '#94a3b8' }}>Anganwadis:</span>
                                  <span style={{ fontWeight: 700 }}>{activeDistrictDetails[hoveredMapDistrict].anganwadis}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                  <span style={{ color: '#94a3b8' }}>Status:</span>
                                  <span style={{ fontWeight: 700, color: activeDistrictDetails[hoveredMapDistrict].status === 'Healthy' ? '#10b981' : '#f59e0b' }}>
                                    {activeDistrictDetails[hoveredMapDistrict].status}
                                  </span>
                                </div>
                              </div>
                            )}
                          </div>

                          {/* District Spotlight Panel */}
                          <div className="map-details-glass" style={{ minHeight: '210px', display: 'flex', flexDirection: 'column' }}>
                            <AnimatePresence mode="wait">
                              <motion.div
                                key={spotlightDistrict}
                                initial={{ opacity: 0, x: 15 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -15 }}
                                transition={{ duration: 0.25 }}
                                style={{ flex: 1, display: 'flex', flexDirection: 'column' }}
                              >
                                <div className="map-details-title">
                                  <Info size={14} color="#10b981" />
                                  {spotlightDistrict === 'Kendujhar' ? 'Keonjhar District' : `${spotlightDistrict} District`}
                                </div>
                                <div className="map-details-row">
                                  <span className="map-details-label">Children Monitored</span>
                                  <span className="map-details-value">{spotlightData.children.toLocaleString()}</span>
                                </div>
                                <div className="map-details-row">
                                  <span className="map-details-label">Kits Distributed</span>
                                  <span className="map-details-value">{spotlightData.kits.toLocaleString()}</span>
                                </div>
                                <div className="map-details-row">
                                  <span className="map-details-label">Recovery Rate</span>
                                  <span className="map-details-value emerald-highlight">{spotlightData.recovery}%</span>
                                </div>
                                <div className="map-details-row">
                                  <span className="map-details-label">Active Anganwadis</span>
                                  <span className="map-details-value">{spotlightData.anganwadis}</span>
                                </div>
                                <div className="map-details-row">
                                  <span className="map-details-label">Status</span>
                                  <span className="map-details-value" style={{ color: spotlightData.status === 'Healthy' ? '#10b981' : '#f59e0b' }}>
                                    {spotlightData.status}
                                  </span>
                                </div>
                              </motion.div>
                            </AnimatePresence>
                          </div>

                        </div>
                      </div>
                    </div>

                    {/* Chart visualizations grid */}
                    <div className="charts-grid-2x2">
                      <div className="chart-card" onClick={() => setSelectedWidgetId('trends_bar')} style={{ cursor: 'pointer' }}>
                        <div className="chart-card-header">
                          <span className="chart-card-title"><BarChart3 size={16} /> Kit Distribution Trends</span>
                          <span className="help-icon-tooltip-wrapper" title="Monthly food basket distribution volumes" style={{ color: '#94a3b8', cursor: 'help' }} onClick={(e) => { e.stopPropagation(); setSelectedWidgetId('trends_bar'); }}><Info size={12} /></span>
                        </div>
                        <div className="chart-content-wrapper">
                          <InteractiveBarChart 
                            data={[
                              { label: 'Jan', value: 12400 },
                              { label: 'Feb', value: 14800 },
                              { label: 'Mar', value: 13900 },
                              { label: 'Apr', value: 15600 },
                              { label: 'May', value: 16800 },
                              { label: 'Jun', value: 18912 }
                            ]}
                          />
                        </div>
                      </div>

                      <div className="chart-card" onClick={() => setSelectedWidgetId('growth_line')} style={{ cursor: 'pointer' }}>
                        <div className="chart-card-header">
                          <span className="chart-card-title"><LineChart size={16} /> Growth Metrics Timeline</span>
                          <span className="help-icon-tooltip-wrapper" title="Month-on-month expansion speed trend" style={{ color: '#94a3b8', cursor: 'help' }} onClick={(e) => { e.stopPropagation(); setSelectedWidgetId('growth_line'); }}><Info size={12} /></span>
                        </div>
                        <div className="chart-content-wrapper">
                          <LineGraph 
                            data={[
                              { label: 'Jan', value: 8.5 },
                              { label: 'Feb', value: 9.8 },
                              { label: 'Mar', value: 9.2 },
                              { label: 'Apr', value: 10.6 },
                              { label: 'May', value: 11.8 },
                              { label: 'Jun', value: 12.4 }
                            ]}
                          />
                        </div>
                      </div>

                      <div className="chart-card" onClick={() => setSelectedWidgetId('composition_pie')} style={{ cursor: 'pointer' }}>
                        <div className="chart-card-header">
                          <span className="chart-card-title"><PieChart size={16} /> Food Basket Composition</span>
                          <span className="help-icon-tooltip-wrapper" title="Nutritional distribution by food category weight" style={{ color: '#94a3b8', cursor: 'help' }} onClick={(e) => { e.stopPropagation(); setSelectedWidgetId('composition_pie'); }}><Info size={12} /></span>
                        </div>
                        <div className="chart-content-wrapper">
                          <SegmentPieChart 
                            data={[
                              { label: 'Rice', value: 35, color: '#10b981' },
                              { label: 'Pulses', value: 20, color: '#3b82f6' },
                              { label: 'Millets', value: 15, color: '#f59e0b' },
                              { label: 'Oil', value: 10, color: '#8b5cf6' },
                              { label: 'Milk Powder', value: 12, color: '#ec4899' },
                              { label: 'Soya Chunks', value: 8, color: '#06b6d4' }
                            ]}
                          />
                        </div>
                      </div>

                      <div className="chart-card" onClick={() => setSelectedWidgetId('age_doughnut')} style={{ cursor: 'pointer' }}>
                        <div className="chart-card-header">
                          <span className="chart-card-title"><PieChart size={16} /> Beneficiary Age Groups</span>
                          <span className="help-icon-tooltip-wrapper" title="Demographic age breakdown of active children" style={{ color: '#94a3b8', cursor: 'help' }} onClick={(e) => { e.stopPropagation(); setSelectedWidgetId('age_doughnut'); }}><Info size={12} /></span>
                        </div>
                        <div className="chart-content-wrapper">
                          <AgeDoughnutChart 
                            data={[
                              { label: '0-6 months', value: 1240, color: '#059669' },
                              { label: '6m-2 years', value: 3450, color: '#34d399' },
                              { label: '2y-5 years', value: 4220, color: '#6ee7b7' }
                            ]}
                          />
                        </div>
                      </div>

                      <div className="chart-card" onClick={() => setSelectedWidgetId('support_heatmap')} style={{ cursor: 'pointer' }}>
                        <div className="chart-card-header">
                          <span className="chart-card-title"><LayoutGrid size={16} /> District Support Matrix</span>
                          <span className="help-icon-tooltip-wrapper" title="Sub-district performance and support heatmap" style={{ color: '#94a3b8', cursor: 'help' }} onClick={(e) => { e.stopPropagation(); setSelectedWidgetId('support_heatmap'); }}><Info size={12} /></span>
                        </div>
                        <div className="chart-content-wrapper">
                          <Heatmap 
                            data={[
                              [{ label: 'Banspal', value: 85 }, { label: 'Champua', value: 40 }, { label: 'Ghatgaon', value: 25 }],
                              [{ label: 'Patnagarh', value: 92 }, { label: 'Titlagarh', value: 70 }, { label: 'Kantabanji', value: 50 }],
                              [{ label: 'Dharamgarh', value: 78 }, { label: 'Junagarh', value: 65 }, { label: 'Lanjigarh', value: 35 }]
                            ]}
                          />
                        </div>
                      </div>

                      <div className="chart-card" onClick={() => setSelectedWidgetId('recovery_stacked')} style={{ cursor: 'pointer' }}>
                        <div className="chart-card-header">
                          <span className="chart-card-title"><LineChart size={16} /> Recovery Trends (Stacked Area)</span>
                          <span className="help-icon-tooltip-wrapper" title="Cumulative actual vs. target recovery timeline" style={{ color: '#94a3b8', cursor: 'help' }} onClick={(e) => { e.stopPropagation(); setSelectedWidgetId('recovery_stacked'); }}><Info size={12} /></span>
                        </div>
                        <div className="chart-content-wrapper">
                          <StackedAreaChart 
                            data={[
                              { label: 'Jan', target: 80, actual: 12 },
                              { label: 'Feb', target: 82, actual: 16 },
                              { label: 'Mar', target: 85, actual: 14 },
                              { label: 'Apr', target: 88, actual: 19 },
                              { label: 'May', target: 91, actual: 21 },
                              { label: 'Jun', target: 94, actual: 25 }
                            ]}
                          />
                        </div>
                      </div>

                      <div className="chart-card sankey-flow-card" style={{ cursor: 'pointer' }} onClick={() => setSelectedWidgetId('sankey_flow')}>
                        <div className="chart-card-header">
                          <span className="chart-card-title"><RefreshCw size={16} /> Logistics & Distribution Sankey Flow</span>
                          <span className="help-icon-tooltip-wrapper" title="Supply chain flow from source to beneficiary" style={{ color: '#94a3b8', cursor: 'help' }} onClick={(e) => { e.stopPropagation(); setSelectedWidgetId('sankey_flow'); }}><Info size={12} /></span>
                        </div>
                        <div className="chart-content-wrapper">
                          <SankeyFlow />
                        </div>
                      </div>

                    </div>
                  </motion.div>
                )}

                {/* TAB 2: ANGANWADI TRAINING */}
                {activeTab === 'training' && (
                  <motion.div
                    key="training"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35 }}
                    style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}
                  >
                    <div className="kpi-cards-grid">
                      <div className="kpi-card" onClick={() => setSelectedWidgetId('trained_workers')} style={{ cursor: 'pointer' }}>
                        <div className="kpi-header">
                          <span className="kpi-title">Workers Trained</span>
                          <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                            <span className="help-icon-tooltip-wrapper" title="Cumulative count of certified Anganwadi teachers" style={{ color: '#94a3b8', cursor: 'help' }} onClick={(e) => { e.stopPropagation(); setSelectedWidgetId('trained_workers'); }}><Info size={12} /></span>
                            <span className="kpi-icon-wrapper"><Award size={16} /></span>
                          </div>
                        </div>
                        <div className="kpi-value">
                          <CountUp end={3450} />
                        </div>
                        <div className="kpi-trend up">
                          +150 new enrollments
                          <Sparkline data={[3100, 3180, 3240, 3310, 3390, 3450]} />
                        </div>
                      </div>

                      <div className="kpi-card" onClick={() => setSelectedWidgetId('centers_covered')} style={{ cursor: 'pointer' }}>
                        <div className="kpi-header">
                          <span className="kpi-title">Centers Covered</span>
                          <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                            <span className="help-icon-tooltip-wrapper" title="Total Anganwadi centers in training network" style={{ color: '#94a3b8', cursor: 'help' }} onClick={(e) => { e.stopPropagation(); setSelectedWidgetId('centers_covered'); }}><Info size={12} /></span>
                            <span className="kpi-icon-wrapper"><MapPin size={16} /></span>
                          </div>
                        </div>
                        <div className="kpi-value">
                          <CountUp end={842} />
                        </div>
                        <div className="kpi-trend up">
                          92% regional presence
                          <Sparkline data={[780, 792, 805, 820, 835, 842]} />
                        </div>
                      </div>

                      <div className="kpi-card" onClick={() => setSelectedWidgetId('training_districts')} style={{ cursor: 'pointer' }}>
                        <div className="kpi-header">
                          <span className="kpi-title">District Reach</span>
                          <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                            <span className="help-icon-tooltip-wrapper" title="Number of active rural healthcare zones" style={{ color: '#94a3b8', cursor: 'help' }} onClick={(e) => { e.stopPropagation(); setSelectedWidgetId('training_districts'); }}><Info size={12} /></span>
                            <span className="kpi-icon-wrapper"><Globe size={16} /></span>
                          </div>
                        </div>
                        <div className="kpi-value">
                          <CountUp end={3} />
                        </div>
                        <div className="kpi-trend neutral">
                          Training deployment zone
                          <Sparkline data={[3, 3, 3, 3, 3, 3]} color="#64748b" />
                        </div>
                      </div>

                      <div className="kpi-card" onClick={() => setSelectedWidgetId('completion_rate')} style={{ cursor: 'pointer' }}>
                        <div className="kpi-header">
                          <span className="kpi-title">Completion Rate</span>
                          <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                            <span className="help-icon-tooltip-wrapper" title="Percentage of enrolled workers who graduate" style={{ color: '#94a3b8', cursor: 'help' }} onClick={(e) => { e.stopPropagation(); setSelectedWidgetId('completion_rate'); }}><Info size={12} /></span>
                            <span className="kpi-icon-wrapper"><CheckCircle2 size={16} /></span>
                          </div>
                        </div>
                        <div className="kpi-value">
                          <CountUp end={96.8} suffix="%" decimals={1} />
                        </div>
                        <div className="kpi-trend up">
                          +0.4% graduation
                          <Sparkline data={[94.5, 95, 95.8, 96, 96.5, 96.8]} />
                        </div>
                      </div>

                      <div className="kpi-card" onClick={() => setSelectedWidgetId('digital_modules')} style={{ cursor: 'pointer' }}>
                        <div className="kpi-header">
                          <span className="kpi-title">Digital Modules</span>
                          <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                            <span className="help-icon-tooltip-wrapper" title="Active interactive digital training courses" style={{ color: '#94a3b8', cursor: 'help' }} onClick={(e) => { e.stopPropagation(); setSelectedWidgetId('digital_modules'); }}><Info size={12} /></span>
                            <span className="kpi-icon-wrapper"><BookOpen size={16} /></span>
                          </div>
                        </div>
                        <div className="kpi-value">
                          <CountUp end={12} />
                        </div>
                        <div className="kpi-trend up">
                          Interactive learning
                          <Sparkline data={[8, 10, 10, 12, 12, 12]} />
                        </div>
                      </div>

                      <div className="kpi-card" onClick={() => setSelectedWidgetId('certificates')} style={{ cursor: 'pointer' }}>
                        <div className="kpi-header">
                          <span className="kpi-title">Certificates Issued</span>
                          <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                            <span className="help-icon-tooltip-wrapper" title="Trained workers completion awards issued" style={{ color: '#94a3b8', cursor: 'help' }} onClick={(e) => { e.stopPropagation(); setSelectedWidgetId('certificates'); }}><Info size={12} /></span>
                            <span className="kpi-icon-wrapper"><Award size={16} /></span>
                          </div>
                        </div>
                        <div className="kpi-value">
                          <CountUp end={3120} />
                        </div>
                        <div className="kpi-trend up">
                          90.4% certified rate
                          <Sparkline data={[2800, 2890, 2950, 3010, 3080, 3120]} />
                        </div>
                      </div>
                    </div>

                    <div className="charts-grid-2x2">
                      <div className="chart-card" onClick={() => setSelectedWidgetId('training_timeline')} style={{ cursor: 'pointer' }}>
                        <div className="chart-card-header">
                          <span className="chart-card-title"><LineChart size={16} /> Capacity Training Timeline</span>
                          <span className="help-icon-tooltip-wrapper" title="Monthly capacity building progression trend" style={{ color: '#94a3b8', cursor: 'help' }} onClick={(e) => { e.stopPropagation(); setSelectedWidgetId('training_timeline'); }}><Info size={12} /></span>
                        </div>
                        <div className="chart-content-wrapper">
                          <LineGraph 
                            data={[
                              { label: 'Jan', value: 45 },
                              { label: 'Feb', value: 58 },
                              { label: 'Mar', value: 52 },
                              { label: 'Apr', value: 64 },
                              { label: 'May', value: 72 },
                              { label: 'Jun', value: 85 }
                            ]}
                          />
                        </div>
                      </div>

                      <div className="chart-card" onClick={() => setSelectedWidgetId('competency_radar')} style={{ cursor: 'pointer' }}>
                        <div className="chart-card-header">
                          <span className="chart-card-title"><Activity size={16} /> Competency Radar Overview</span>
                          <span className="help-icon-tooltip-wrapper" title="Radar overview of worker competency scores" style={{ color: '#94a3b8', cursor: 'help' }} onClick={(e) => { e.stopPropagation(); setSelectedWidgetId('competency_radar'); }}><Info size={12} /></span>
                        </div>
                        <div className="chart-content-wrapper">
                          <RadarChart 
                            data={[
                              { label: 'Teaching', value: 85 },
                              { label: 'Nutrition', value: 92 },
                              { label: 'Health', value: 80 },
                              { label: 'Digital', value: 75 },
                              { label: 'Community', value: 88 }
                            ]}
                          />
                        </div>
                      </div>

                      <div className="chart-card" onClick={() => setSelectedWidgetId('category_pie')} style={{ cursor: 'pointer' }}>
                        <div className="chart-card-header">
                          <span className="chart-card-title"><BarChart3 size={16} /> Training Category Breakdown</span>
                          <span className="help-icon-tooltip-wrapper" title="Certification distribution by curriculum category" style={{ color: '#94a3b8', cursor: 'help' }} onClick={(e) => { e.stopPropagation(); setSelectedWidgetId('category_pie'); }}><Info size={12} /></span>
                        </div>
                        <div className="chart-content-wrapper">
                          <SegmentPieChart 
                            data={[
                              { label: 'Hygiene', value: 30, color: '#10b981' },
                              { label: 'Pedagogy', value: 25, color: '#3b82f6' },
                              { label: 'Nutrition', value: 25, color: '#f59e0b' },
                              { label: 'Tech Tools', value: 20, color: '#8b5cf6' }
                            ]}
                          />
                        </div>
                      </div>

                      <div className="chart-card" onClick={() => setSelectedWidgetId('leaderboard')} style={{ cursor: 'pointer' }}>
                        <div className="chart-card-header">
                          <span className="chart-card-title"><BarChart3 size={16} /> District Completion Leaderboard</span>
                          <span className="help-icon-tooltip-wrapper" title="District-level worker training ranking" style={{ color: '#94a3b8', cursor: 'help' }} onClick={(e) => { e.stopPropagation(); setSelectedWidgetId('leaderboard'); }}><Info size={12} /></span>
                        </div>
                        <div className="chart-content-wrapper">
                          <div className="leaderboard-list">
                            <div className="leaderboard-row">
                              <span className="leaderboard-rank top-rank">#1</span>
                              <span className="leaderboard-label">Keonjhar</span>
                              <div className="leaderboard-bar-bg">
                                <div className="leaderboard-bar-fill" style={{ width: '98%' }} />
                              </div>
                              <span className="leaderboard-val">98.4%</span>
                            </div>
                            <div className="leaderboard-row">
                              <span className="leaderboard-rank">#2</span>
                              <span className="leaderboard-label">Kalahandi</span>
                              <div className="leaderboard-bar-bg">
                                <div className="leaderboard-bar-fill" style={{ width: '96%' }} />
                              </div>
                              <span className="leaderboard-val">96.2%</span>
                            </div>
                            <div className="leaderboard-row">
                              <span className="leaderboard-rank">#3</span>
                              <span className="leaderboard-label">Balangir</span>
                              <div className="leaderboard-bar-bg">
                                <div className="leaderboard-bar-fill" style={{ width: '94%' }} />
                              </div>
                              <span className="leaderboard-val">94.8%</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="chart-card" onClick={() => setSelectedWidgetId('enrollment_bar')} style={{ cursor: 'pointer' }}>
                        <div className="chart-card-header">
                          <span className="chart-card-title"><BarChart3 size={16} /> Monthly Worker Enrollment</span>
                          <span className="help-icon-tooltip-wrapper" title="Monthly count of new worker registrations" style={{ color: '#94a3b8', cursor: 'help' }} onClick={(e) => { e.stopPropagation(); setSelectedWidgetId('enrollment_bar'); }}><Info size={12} /></span>
                        </div>
                        <div className="chart-content-wrapper">
                          <HorizontalBarChart 
                            data={[
                              { label: 'Jan', value: 250 },
                              { label: 'Feb', value: 310 },
                              { label: 'Mar', value: 290 },
                              { label: 'Apr', value: 340 },
                              { label: 'May', value: 410 },
                              { label: 'Jun', value: 450 }
                            ]}
                          />
                        </div>
                      </div>

                      <div className="chart-card" onClick={() => setSelectedWidgetId('calendar')} style={{ cursor: 'pointer' }}>
                        <div className="chart-card-header">
                          <span className="chart-card-title"><Calendar size={16} /> Workshop Matrix Scheduler</span>
                          <span className="help-icon-tooltip-wrapper" title="Calendar of scheduled training sessions" style={{ color: '#94a3b8', cursor: 'help' }} onClick={(e) => { e.stopPropagation(); setSelectedWidgetId('calendar'); }}><Info size={12} /></span>
                        </div>
                        <div className="chart-content-wrapper">
                          <div className="calendar-widget">
                            <div className="calendar-header">July 2026</div>
                            <div className="calendar-grid">
                              {['S','M','T','W','T','F','S'].map((day, i) => (
                                <div key={i} className="calendar-day-header">{day}</div>
                              ))}
                              {Array.from({ length: 31 }, (_, i) => {
                                const day = i + 1;
                                const isSession = [3, 9, 15, 20, 24, 29].includes(day);
                                return (
                                  <div 
                                    key={i} 
                                    className={`calendar-day-cell ${isSession ? 'active-session' : ''}`}
                                    title={isSession ? `Training Session scheduled on July ${day}` : ''}
                                  >
                                    {day}
                                  </div>
                                )
                              })}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* TAB 3: AI ANGANWADI */}
                {activeTab === 'ai' && (
                  <motion.div
                    key="ai"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35 }}
                    style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}
                  >
                    <div className="kpi-cards-grid">
                      <div className="kpi-card" onClick={() => setSelectedWidgetId('smart_boards')} style={{ cursor: 'pointer' }}>
                        <div className="kpi-header">
                          <span className="kpi-title">Smart Boards</span>
                          <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                            <span className="help-icon-tooltip-wrapper" title="Operational digital interactive boards" style={{ color: '#94a3b8', cursor: 'help' }} onClick={(e) => { e.stopPropagation(); setSelectedWidgetId('smart_boards'); }}><Info size={12} /></span>
                            <span className="kpi-icon-wrapper"><Cpu size={16} /></span>
                          </div>
                        </div>
                        <div className="kpi-value">
                          <CountUp end={240} />
                        </div>
                        <div className="kpi-trend up">
                          98% operational rate
                          <Sparkline data={[210, 220, 225, 230, 235, 240]} />
                        </div>
                      </div>

                      <div className="kpi-card" onClick={() => setSelectedWidgetId('ai_assessments')} style={{ cursor: 'pointer' }}>
                        <div className="kpi-header">
                          <span className="kpi-title">AI Assessments</span>
                          <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                            <span className="help-icon-tooltip-wrapper" title="AI nutrition and growth evaluation logs" style={{ color: '#94a3b8', cursor: 'help' }} onClick={(e) => { e.stopPropagation(); setSelectedWidgetId('ai_assessments'); }}><Info size={12} /></span>
                            <span className="kpi-icon-wrapper"><Activity size={16} /></span>
                          </div>
                        </div>
                        <div className="kpi-value">
                          <CountUp end={45210} />
                        </div>
                        <div className="kpi-trend up">
                          +1,420 screening logs
                          <Sparkline data={[38000, 39500, 41200, 42900, 44100, 45210]} />
                        </div>
                      </div>

                      <div className="kpi-card" onClick={() => setSelectedWidgetId('children_screened')} style={{ cursor: 'pointer' }}>
                        <div className="kpi-header">
                          <span className="kpi-title">Children Screened</span>
                          <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                            <span className="help-icon-tooltip-wrapper" title="Total children monitored via AI dashboard" style={{ color: '#94a3b8', cursor: 'help' }} onClick={(e) => { e.stopPropagation(); setSelectedWidgetId('children_screened'); }}><Info size={12} /></span>
                            <span className="kpi-icon-wrapper"><Users size={16} /></span>
                          </div>
                        </div>
                        <div className="kpi-value">
                          <CountUp end={12450} />
                        </div>
                        <div className="kpi-trend up">
                          94.2% diagnostic logs
                          <Sparkline data={[11200, 11500, 11800, 12100, 12300, 12450]} />
                        </div>
                      </div>

                      <div className="kpi-card" onClick={() => setSelectedWidgetId('model_accuracy')} style={{ cursor: 'pointer' }}>
                        <div className="kpi-header">
                          <span className="kpi-title">Model Accuracy</span>
                          <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                            <span className="help-icon-tooltip-wrapper" title="AI diagnostic model precision rate" style={{ color: '#94a3b8', cursor: 'help' }} onClick={(e) => { e.stopPropagation(); setSelectedWidgetId('model_accuracy'); }}><Info size={12} /></span>
                            <span className="kpi-icon-wrapper"><CheckCircle2 size={16} /></span>
                          </div>
                        </div>
                        <div className="kpi-value">
                          <CountUp end={98.6} suffix="%" decimals={1} />
                        </div>
                        <div className="kpi-trend up">
                          +0.2% epochs shift
                          <Sparkline data={[98.1, 98.2, 98.3, 98.4, 98.5, 98.6]} />
                        </div>
                      </div>

                      <div className="kpi-card" onClick={() => setSelectedWidgetId('ai_usage')} style={{ cursor: 'pointer' }}>
                        <div className="kpi-header">
                          <span className="kpi-title">AI Usage</span>
                          <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                            <span className="help-icon-tooltip-wrapper" title="Classroom screen time statistics" style={{ color: '#94a3b8', cursor: 'help' }} onClick={(e) => { e.stopPropagation(); setSelectedWidgetId('ai_usage'); }}><Info size={12} /></span>
                            <span className="kpi-icon-wrapper"><Activity size={16} /></span>
                          </div>
                        </div>
                        <div className="kpi-value">
                          <CountUp end={94.2} suffix="h" decimals={1} />
                        </div>
                        <div className="kpi-trend up">
                          High utility metrics
                          <Sparkline data={[88, 90, 91.5, 92, 93.8, 94.2]} />
                        </div>
                      </div>

                      <div className="kpi-card" onClick={() => setSelectedWidgetId('reports_sent')} style={{ cursor: 'pointer' }}>
                        <div className="kpi-header">
                          <span className="kpi-title">Reports Sent</span>
                          <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                            <span className="help-icon-tooltip-wrapper" title="AI growth progress reports dispatched" style={{ color: '#94a3b8', cursor: 'help' }} onClick={(e) => { e.stopPropagation(); setSelectedWidgetId('reports_sent'); }}><Info size={12} /></span>
                            <span className="kpi-icon-wrapper"><FileText size={16} /></span>
                          </div>
                        </div>
                        <div className="kpi-value">
                          <CountUp end={18900} />
                        </div>
                        <div className="kpi-trend up">
                          Automated delivery
                          <Sparkline data={[16500, 17100, 17600, 18100, 18500, 18900]} />
                        </div>
                      </div>
                    </div>

                    <div className="charts-grid-2x2">
                      <div className="chart-card" onClick={() => setSelectedWidgetId('anomalies_line')} style={{ cursor: 'pointer' }}>
                        <div className="chart-card-header">
                          <span className="chart-card-title"><LineChart size={16} /> Live Anomalies Tracker</span>
                          <span className="help-icon-tooltip-wrapper" title="Diurnal trend of AI malnutrition anomalies" style={{ color: '#94a3b8', cursor: 'help' }} onClick={(e) => { e.stopPropagation(); setSelectedWidgetId('anomalies_line'); }}><Info size={12} /></span>
                        </div>
                        <div className="chart-content-wrapper">
                          <LineGraph 
                            data={[
                              { label: '00:00', value: 12 },
                              { label: '04:00', value: 18 },
                              { label: '08:00', value: 15 },
                              { label: '12:00', value: 22 },
                              { label: '16:00', value: 29 },
                              { label: '20:00', value: 24 }
                            ]}
                          />
                        </div>
                      </div>

                      <div className="chart-card" onClick={() => setSelectedWidgetId('confidence_gauge')} style={{ cursor: 'pointer' }}>
                        <div className="chart-card-header">
                          <span className="chart-card-title"><Activity size={16} /> Model Confidence Meter</span>
                          <span className="help-icon-tooltip-wrapper" title="AI diagnostic model validation score" style={{ color: '#94a3b8', cursor: 'help' }} onClick={(e) => { e.stopPropagation(); setSelectedWidgetId('confidence_gauge'); }}><Info size={12} /></span>
                        </div>
                        <div className="chart-content-wrapper">
                          <AIConfidenceGauge score={98.6} />
                        </div>
                      </div>

                      <div className="chart-card" onClick={() => setSelectedWidgetId('risk_pie')} style={{ cursor: 'pointer' }}>
                        <div className="chart-card-header">
                          <span className="chart-card-title"><PieChart size={16} /> Risk Category Segment</span>
                          <span className="help-icon-tooltip-wrapper" title="Malnutrition risk distribution of screened children" style={{ color: '#94a3b8', cursor: 'help' }} onClick={(e) => { e.stopPropagation(); setSelectedWidgetId('risk_pie'); }}><Info size={12} /></span>
                        </div>
                        <div className="chart-content-wrapper">
                          <SegmentPieChart 
                            data={[
                              { label: 'Low Risk', value: 78, color: '#10b981' },
                              { label: 'Moderate Risk', value: 16, color: '#f59e0b' },
                              { label: 'High Risk', value: 6, color: '#ef4444' }
                            ]}
                          />
                        </div>
                      </div>

                      <div className="chart-card" onClick={() => setSelectedWidgetId('convergence_line')} style={{ cursor: 'pointer' }}>
                        <div className="chart-card-header">
                          <span className="chart-card-title"><LineChart size={16} /> Accuracy Convergence Trend</span>
                          <span className="help-icon-tooltip-wrapper" title="AI training epoch accuracy timeline" style={{ color: '#94a3b8', cursor: 'help' }} onClick={(e) => { e.stopPropagation(); setSelectedWidgetId('convergence_line'); }}><Info size={12} /></span>
                        </div>
                        <div className="chart-content-wrapper">
                          <LineGraph 
                            data={[
                              { label: 'Epoch 10', value: 92.4 },
                              { label: 'Epoch 20', value: 94.6 },
                              { label: 'Epoch 30', value: 96.2 },
                              { label: 'Epoch 40', value: 97.8 },
                              { label: 'Epoch 50', value: 98.6 }
                            ]}
                          />
                        </div>
                      </div>

                      <div className="chart-card" onClick={() => setSelectedWidgetId('scatter_plot')} style={{ cursor: 'pointer' }}>
                        <div className="chart-card-header">
                          <span className="chart-card-title"><Activity size={16} /> assessments Scatter Plot</span>
                          <span className="help-icon-tooltip-wrapper" title="AI screen counts vs. precision mapping" style={{ color: '#94a3b8', cursor: 'help' }} onClick={(e) => { e.stopPropagation(); setSelectedWidgetId('scatter_plot'); }}><Info size={12} /></span>
                        </div>
                        <div className="chart-content-wrapper">
                          <ScatterPlot 
                            data={[
                              { x: 10, y: 88 },
                              { x: 25, y: 92 },
                              { x: 45, y: 94 },
                              { x: 60, y: 96 },
                              { x: 80, y: 98 },
                              { x: 95, y: 98.6 }
                            ]}
                          />
                        </div>
                      </div>

                      <div className="chart-card" onClick={() => setSelectedWidgetId('feature_weights')} style={{ cursor: 'pointer' }}>
                        <div className="chart-card-header">
                          <span className="chart-card-title"><BarChart3 size={16} /> Diagnostic Feature Weights</span>
                          <span className="help-icon-tooltip-wrapper" title="AI diagnostic model variable weights" style={{ color: '#94a3b8', cursor: 'help' }} onClick={(e) => { e.stopPropagation(); setSelectedWidgetId('feature_weights'); }}><Info size={12} /></span>
                        </div>
                        <div className="chart-content-wrapper">
                          <div className="leaderboard-list">
                            <div className="leaderboard-row">
                              <span className="leaderboard-label">MUAC</span>
                              <div className="leaderboard-bar-bg">
                                <div className="leaderboard-bar-fill" style={{ width: '94%' }} />
                              </div>
                              <span className="leaderboard-val">94%</span>
                            </div>
                            <div className="leaderboard-row">
                              <span className="leaderboard-label">Height</span>
                              <div className="leaderboard-bar-bg">
                                <div className="leaderboard-bar-fill" style={{ width: '86%' }} />
                              </div>
                              <span className="leaderboard-val">86%</span>
                            </div>
                            <div className="leaderboard-row">
                              <span className="leaderboard-label">Weight</span>
                              <div className="leaderboard-bar-bg">
                                <div className="leaderboard-bar-fill" style={{ width: '82%' }} />
                              </div>
                              <span className="leaderboard-val">82%</span>
                            </div>
                            <div className="leaderboard-row">
                              <span className="leaderboard-label">Diet Log</span>
                              <div className="leaderboard-bar-bg">
                                <div className="leaderboard-bar-fill" style={{ width: '65%' }} />
                              </div>
                              <span className="leaderboard-val">65%</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

              </AnimatePresence>

            </div>

            {/* Right Sidebar: Timeline Alert panel */}
            <aside className="dashboard-right-panel">
              <div className="activity-feed-card">
                <div className="activity-feed-title">
                  <Activity size={16} color="#10b981" />
                  Live Activity & AI Alerts
                </div>
                
                <div className="activity-timeline">
                  <div className="timeline-item">
                    <span className="timeline-icon-box ai-alert"><AlertTriangle size={10} /></span>
                    <div className="timeline-info">
                      <span className="timeline-time">5 mins ago</span>
                      <div className="timeline-item-title">AI Malnutrition Alert</div>
                      <p className="timeline-desc">Critical threshold trigger detected in Patnagarh block. Follow-up dispatched.</p>
                    </div>
                  </div>

                  <div className="timeline-item">
                    <span className="timeline-icon-box"><CheckCircle2 size={10} /></span>
                    <div className="timeline-info">
                      <span className="timeline-time">25 mins ago</span>
                      <div className="timeline-item-title">Nutrition Kit Delivery</div>
                      <p className="timeline-desc">45 high-protein baskets successfully checked into Ghatgaon Anganwadi.</p>
                    </div>
                  </div>

                  <div className="timeline-item">
                    <span className="timeline-icon-box"><Award size={10} /></span>
                    <div className="timeline-info">
                      <span className="timeline-time">1 hour ago</span>
                      <div className="timeline-item-title">Sevika Training Completion</div>
                      <p className="timeline-desc">14 workers in Kalahandi finished the Pediatric Tech Diagnostic module.</p>
                    </div>
                  </div>

                  <div className="timeline-item">
                    <span className="timeline-icon-box"><Info size={10} /></span>
                    <div className="timeline-info">
                      <span className="timeline-time">3 hours ago</span>
                      <div className="timeline-item-title">New District Pipeline</div>
                      <p className="timeline-desc">Regional demographic mapping pipeline initialized for Sundargarh border blocks.</p>
                    </div>
                  </div>
                </div>
              </div>
            </aside>

          </div>

          {/* 5. Bottom Section Counters */}
          <footer className="dashboard-bottom-section">
            <div className="impact-grid-counters">
              <div className="counter-box">
                <div className="counter-val"><CountUp end={120450} /></div>
                <div className="counter-label">People Reached</div>
              </div>
              <div className="counter-box">
                <div className="counter-val"><CountUp end={1240} /></div>
                <div className="counter-label">Villages Covered</div>
              </div>
              <div className="counter-box">
                <div className="counter-val"><CountUp end={3} /></div>
                <div className="counter-label">Districts</div>
              </div>
              <div className="counter-box">
                <div className="counter-val"><CountUp end={3450} /></div>
                <div className="counter-label">Workers</div>
              </div>
              <div className="counter-box">
                <div className="counter-val"><CountUp end={842} /></div>
                <div className="counter-label">Schools</div>
              </div>
              <div className="counter-box">
                <div className="counter-val"><CountUp end={12450} /></div>
                <div className="counter-label">Children</div>
              </div>
              <div className="counter-box">
                <div className="counter-val"><CountUp end={45210} /></div>
                <div className="counter-label">AI Predictions</div>
              </div>
            </div>
          </footer>

        </div>
      </main>

      <AnimatePresence>
        {selectedWidgetId && (
          <WidgetSlideOver 
            widgetId={selectedWidgetId} 
            onClose={() => setSelectedWidgetId(null)} 
            activeDistrict={filters.district}
            onFilterDistrict={(d) => handleFilterChange('district', d)}
            onSelectWidgetId={(id) => setSelectedWidgetId(id)}
          />
        )}
      </AnimatePresence>
    </>
  );
}