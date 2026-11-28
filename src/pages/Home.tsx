import { useEffect, useState } from 'react';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import type { Service } from '../lib/types';
import { demoServices } from '../lib/demo';
import { useBusinessSettings } from '../hooks/useBusinessSettings';
import Navbar from '../components/public/Navbar';
import Hero from '../components/public/Hero';
import Services from '../components/public/Services';
import Story from '../components/public/Story';
import About from '../components/public/About';
import Booking from '../components/public/Booking';
import Footer from '../components/public/Footer';

export default function Home() {
  const { settings, dbSettings, error: settingsError, reload: reloadSettings } = useBusinessSettings();
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [servicesError, setServicesError] = useState(false);
  const [servicesReload, setServicesReload] = useState(0);
  const [preselectedServiceId, setPreselectedServiceId] = useState<string | null>(null);

  useEffect(() => {
    setServicesError(false);
    (async () => {
      if (!isSupabaseConfigured) {
        setServices(demoServices.filter((s) => s.is_active));
        setLoading(false);
        return;
      }
      const { data, error } = await supabase
        .from('services')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: true });
      setServicesError(!!error);
      setServices((data as Service[]) ?? []);
      setLoading(false);
    })();
  }, [servicesReload]);

  return (
    <div className="min-h-screen bg-ivory-50">
      <Navbar settings={settings} />
      <main>
        <Hero />
        <Services
          services={services}
          loading={loading}
          onSelect={(s) => setPreselectedServiceId(s.id)}
        />
        <Story />
        <About />
        <Booking
          services={services}
          settings={settings}
          dbSettings={dbSettings}
          loadError={servicesError || settingsError}
          onRetryLoad={() => {
            if (servicesError) setServicesReload((n) => n + 1);
            if (settingsError) reloadSettings();
          }}
          preselectedServiceId={preselectedServiceId}
          clearPreselect={() => setPreselectedServiceId(null)}
        />
      </main>
      <Footer settings={settings} />
    </div>
  );
}
