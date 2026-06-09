import { envSecrets } from './env.secrets';

export const environment = {
  production: false,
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
  /** OpenRouter — apiKey loaded from .env via scripts/sync-env.js */
  openRouter: {
    apiKey: envSecrets.openRouterApiKey,
    baseUrl: 'https://openrouter.ai/api/v1',
    model: envSecrets.openRouterModel,
    siteUrl: 'http://localhost:4200',
    siteName: 'Barangay System',
  },
};
