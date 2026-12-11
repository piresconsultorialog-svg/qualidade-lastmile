// Camada de acesso ao Supabase (auth, organização ativa, consultas)
import { createClient } from '@supabase/supabase-js';
import { loadConfig } from './config.js';