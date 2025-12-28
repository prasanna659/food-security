type Metric = {
  id: string;
  name: string;
  label?: string;
  value: number;
  delta?: number;
};

const reportWebVitals = (onPerfEntry?: (metric: Metric) => void) => {
  if (onPerfEntry && typeof onPerfEntry === 'function') {
    // noop placeholder — real implementation can use web-vitals package
  }
};

export default reportWebVitals;
