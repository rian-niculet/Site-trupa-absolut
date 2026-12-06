-- Run this once in Supabase SQL Editor after `npm run db:push`
-- Enables Row-Level Security on every table so public `anon` PostgREST access is blocked by default.
-- Server-side Drizzle queries (`DATABASE_URL` postgres/service role) continue working normally.

ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shows ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.performances ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ip_activity_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ip_bans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_audit_logs ENABLE ROW LEVEL SECURITY;
