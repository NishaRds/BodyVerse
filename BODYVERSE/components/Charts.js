/**
 * BODYVERSE - Clean & Simple Chart Wrappers (Chart.js)
 * Light, readable, uncluttered charts for everyday users.
 */

window.BodyverseCharts = (function () {
  const { useEffect, useRef } = React;

  function BaseChart({ type, data, options, height = 220 }) {
    const canvasRef = useRef(null);
    const chartRef = useRef(null);

    useEffect(() => {
      if (!canvasRef.current || !window.Chart) return;
      if (chartRef.current) {
        chartRef.current.destroy();
      }
      const ctx = canvasRef.current.getContext('2d');
      chartRef.current = new window.Chart(ctx, {
        type,
        data,
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: 'index', intersect: false },
          plugins: {
            legend: {
              labels: {
                color: '#334155',
                font: { family: "'Plus Jakarta Sans', sans-serif", size: 11, weight: '600' },
                usePointStyle: true,
                boxWidth: 8
              }
            },
            tooltip: {
              backgroundColor: '#0f172a',
              titleColor: '#ffffff',
              bodyColor: '#e2e8f0',
              padding: 10,
              cornerRadius: 10
            }
          },
          ...options
        }
      });

      return () => {
        if (chartRef.current) {
          chartRef.current.destroy();
          chartRef.current = null;
        }
      };
    }, [type, JSON.stringify(data), JSON.stringify(options)]);

    return (
      <div style={{ height: `${height}px`, position: 'relative', width: '100%' }}>
        <canvas ref={canvasRef} />
      </div>
    );
  }

  function LineTrendChart({ labels, datasets, height = 220, yMax = 100 }) {
    const data = { labels, datasets };
    const options = {
      scales: {
        x: {
          grid: { color: 'rgba(148, 163, 184, 0.15)' },
          ticks: { color: '#64748b', font: { size: 11 } }
        },
        y: {
          min: 0,
          max: yMax,
          grid: { color: 'rgba(148, 163, 184, 0.15)' },
          ticks: { color: '#64748b', font: { size: 11 } }
        }
      }
    };
    return <BaseChart type="line" data={data} options={options} height={height} />;
  }

  function BarComparisonChart({ labels, datasets, height = 220, yMax }) {
    const data = { labels, datasets };
    const options = {
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: '#64748b', font: { size: 11 } }
        },
        y: {
          beginAtZero: true,
          ...(yMax ? { max: yMax } : {}),
          grid: { color: 'rgba(148, 163, 184, 0.15)' },
          ticks: { color: '#64748b', font: { size: 11 } }
        }
      }
    };
    return <BaseChart type="bar" data={data} options={options} height={height} />;
  }

  return { LineTrendChart, BarComparisonChart };
})();
