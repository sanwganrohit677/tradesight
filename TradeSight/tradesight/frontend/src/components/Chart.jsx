import { useEffect, useRef } from 'react';
import { createChart } from 'lightweight-charts';

const Chart = () => {
  const chartContainerRef = useRef();
  const chartRef = useRef();

  useEffect(() => {
    const chart = createChart(chartContainerRef.current, {
      width: chartContainerRef.current.clientWidth,
      height: 400,
      layout: {
        backgroundColor: '#0f1420',
        textColor: '#aab2bf',
      },
      grid: {
        vertLines: {
          color: '#334155',
        },
        horzLines: {
          color: '#334155',
        },
      },
    });

    const candlestickSeries = chart.addCandlestickSeries({
      upColor: '#45c97f',
      downColor: '#ff6b6b',
      borderVisible: false,
      wickUpColor: '#45c97f',
      wickDownColor: '#ff6b6b',
    });

    // Mock data
    const data = [
      { time: '2023-01-01', open: 100, high: 110, low: 90, close: 105 },
      { time: '2023-01-02', open: 105, high: 115, low: 95, close: 110 },
    ];
    candlestickSeries.setData(data);

    chartRef.current = chart;

    return () => {
      chart.remove();
    };
  }, []);

  return <div ref={chartContainerRef} className="w-full h-96" />;
};

export default Chart;
