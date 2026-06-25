import { useState, useEffect } from 'react';

export function useData() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      import('../data/data.json')
        .then(module => {
          setData(module.default);
          setLoading(false);
        })
        .catch(() => {
          setError('Unable to load customer data. Please try again.');
          setLoading(false);
        });
    }, 1400);

    return () => clearTimeout(timer);
  }, []);

  const retry = () => {
    setLoading(true);
    setError(null);
    setData(null);
  };

  return { data, loading, error, retry };
}
