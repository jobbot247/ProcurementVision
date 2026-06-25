-- Migration: 015_xero_force_rls.sql
-- Target repo: jobbot247/tradieflow (post-merge corrective for PR #66).
-- Adds FORCE ROW LEVEL SECURITY to all Xero tables. FORCE ROW LEVEL SECURITY
-- makes table-owner access subject to RLS. Browser access remains denied, and
-- service-role use remains server-side only.
--
-- Ted finding: FORCE ROW LEVEL SECURITY was absent from credential/audit tables.
-- Live-schema verification (2026-06-25) confirmed:
--   * all 8 xero_* tables have rls_enabled = true, force_rls = false
--   * an 8th table, xero_sync_operations, was not in Ted's original note but
--     has the same gap and is included here for consistency (Captain's call,
--     flagged for Ted).
--
-- Do not apply to staging or production without Vinod authorisation.
--
-- Xero safety statement: This migration DOES touch tenant scoping (RLS
-- enforcement on credential, OAuth, sync, and audit tables). It does NOT touch
-- tokens, invoice financial data, Xero sync state logic, retry behaviour, or
-- customer/contact data exposure.

-- Credential / OAuth / audit / sync tables — owner access made subject to RLS
ALTER TABLE xero_oauth_states        FORCE ROW LEVEL SECURITY;
ALTER TABLE xero_pending_selections  FORCE ROW LEVEL SECURITY;
ALTER TABLE xero_connections         FORCE ROW LEVEL SECURITY;
ALTER TABLE xero_sync_attempts       FORCE ROW LEVEL SECURITY;
ALTER TABLE xero_sync_operations     FORCE ROW LEVEL SECURITY;
ALTER TABLE xero_audit_log           FORCE ROW LEVEL SECURITY;

-- Owner-only tables — belt-and-braces, recommended by Ted
ALTER TABLE xero_settings            FORCE ROW LEVEL SECURITY;
ALTER TABLE xero_contacts            FORCE ROW LEVEL SECURITY;
