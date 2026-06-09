import { envSecrets } from './env.secrets';

export const environment = {
  production: true,
  supabase: {
    url: envSecrets.supabaseUrl || 'https://snhdqormtipfoujfrryp.supabase.co',
    anonKey: envSecrets.supabaseAnonKey || '',
  },
  database: {
    host: 'db.snhdqormtipfoujfrryp.supabase.co',
    port: 5432,
    name: 'postgres',
    connectionUrl: 'postgresql://postgres:[YOUR-PASSWORD]@db.snhdqormtipfoujfrryp.supabase.co:5432/postgres',
  },
  openRouter: {
    apiKey: envSecrets.openRouterApiKey,
    baseUrl: 'https://openrouter.ai/api/v1',
    model: envSecrets.openRouterModel,
    siteUrl: 'https://barangay-system1.vercel.app',
    siteName: 'Barangay System',
  },
};
