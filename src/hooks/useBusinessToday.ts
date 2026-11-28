import { useEffect, useState } from 'react';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import { businessToday, dateKey, resolveTimeZone } from '../lib/businessTime';

/**
 * Today's date key (YYYY-MM-DD) on the studio's clock, from
 * business_settings.time_zone. Falls back to the device date only while the
 * setting loads, in demo mode, or when it cannot be read or is not valid.
 */
export function useBusinessToday(): string {
  const [timeZone, setTimeZone] = useState<string | null>(null);

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    let active = true;
    supabase
      .from('business_settings')
      .select('time_zone')
      .order('created_at', { ascending: true })
      .limit(1)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!active || error) return;
        setTimeZone(resolveTimeZone(data as { time_zone?: string | null } | null));
      });
    return () => {
      active = false;
    };
  }, []);

  return dateKey(timeZone ? businessToday(timeZone) : new Date());
}
