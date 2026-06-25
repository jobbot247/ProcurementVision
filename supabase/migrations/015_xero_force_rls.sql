-- Migration: 015_xero_force_rls.sql
-- Post-merge corrective for PR #66 (013_xero_schema, 014_xero_rls).
-- Adds FORCE ROW LEVEL SECURITY to Xero credential/audit tables so that
-- service_role connections cannot bypass RLS on sensitive data.
--
-- Ted finding: FORCE ROW LEVEL SECURITY was absent from credential/audit tables.
-- Do not apply to staging or production without Vinod authorisation.
--
-- Xero safety statement: This migration DOES touch tenant scoping (RLS enforcement
-- on credential, OAuth, sync, and audit tables). It does NOT touch tokens, invoice
-- financial data, Xero sync state logic, retry behaviour, or contact data exposure.

-- Credential / OAuth / audit tables — deny all browser-role access, no exceptions
ALTER TABLE xero_oauth_states        FORCE ROW LEVEL SECURITY;
ALTER TABLE xero_pending_selections  FORCE ROW LEVEL SECURITY;
ALTER TABLE xero_connections         FORCE ROW LEVEL SECURITY;
ALTER TABLE xero_sync_attempts       FORCE ROW LEVEL SECURITY;
ALTER TABLE xero_audit_log           FORCE ROW LEVEL SECURITY;

-- Owner-only tables — belt-and-braces, recommended by Ted
ALTER TABLE xero_settings            FORCE ROW LEVEL SECURITY;
ALTER TABLE xero_contacts            FORCE ROW LEVEL SECURITY;
