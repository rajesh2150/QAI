import { useEffect, useState } from 'react';
import { coverageService } from '@/services/api';
import { useCoverageStore } from '@/store';
import type { CoverageSummary, Module, CoverageTrend } from '@/types';

export const useCoverageSummary = () => {
  const { summary, setSummary, loading, setLoading, error, setError } = useCoverageStore();

  useEffect(() => {
    const fetchSummary = async () => {
      setLoading(true);
      try {
        const data = await coverageService.getSummary();
        setSummary(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch summary');
      } finally {
        setLoading(false);
      }
    };

    if (!summary) {
      fetchSummary();
    }
  }, []);

  return { summary, loading, error };
};

export const useModules = () => {
  const { modules, setModules, loading, setLoading, error, setError } = useCoverageStore();

  useEffect(() => {
    const fetchModules = async () => {
      setLoading(true);
      try {
        const data = await coverageService.getModules();
        setModules(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch modules');
      } finally {
        setLoading(false);
      }
    };

    if (modules.length === 0) {
      fetchModules();
    }
  }, []);

  return { modules, loading, error };
};

export const useCoverageTrend = () => {
  const [trend, setTrend] = useState<CoverageTrend[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTrend = async () => {
      setLoading(true);
      try {
        const data = await coverageService.getCoverageTrend();
        setTrend(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch trend');
      } finally {
        setLoading(false);
      }
    };

    fetchTrend();
  }, []);

  return { trend, loading, error };
};

