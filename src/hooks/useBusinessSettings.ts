import { useEffect, useState } from 'react';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import type { BusinessSettings } from '../lib/types';
import { demoSettings } from '../lib/demo';

export const DEFAULT_BUSINESS: BusinessSettings = demoSettings;

export function useBusinessSettings() {
  const [settings, setSettings] = useState<BusinessSettings | null>(null);
  const [loading, setLoading] = useState(true);
  // "setup": the table is missing (a new, empty Supabase project); "failed": anything else.
  const [error, setError] = useState<'setup' | 'failed' | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    setError(null);
    (async () => {
      if (!isSupabaseConfigured) {
        if (active) {
          setSettings(demoSettings);
          setLoading(false);
        }
        return;
      }
      try {
        const { data, error: e } = await supabase
          .from('business_settings')
          .select('*')
          .order('created_at', { ascending: true })
          .limit(1)
          .maybeSingle();
        if (active) {
          setError(e ? (e.code === 'PGRST205' || e.code === '42P01' ? 'setup' : 'failed') : null);
          setSettings((data as BusinessSettings) ?? null);
        }
      } catch {
        if (active) {
          setError('failed');
          setSettings(null);
        }
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [reloadKey]);

  const reload = () => setReloadKey((k) => k + 1);

  // dbSettings: the real row (null when there is none: the database then uses its default time zone).
  return { settings: settings ?? DEFAULT_BUSINESS, dbSettings: settings, loading, error, reload };
}
