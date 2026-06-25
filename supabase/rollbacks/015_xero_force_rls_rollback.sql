-- Rollback: 015_xero_force_rls_rollback.sql
-- Target repo: jobbot247/tradieflow. Reverses 015_xero_force_rls.sql.
-- WARNING: After rollback, table-owner access is no longer subject to RLS on
-- these tables. Browser access remains denied and service-role use remains
-- server-side only, but the owner-subject-to-RLS guarantee is removed.
-- Only run under explicit Vinod authorisation.

ALTER TABLE xero_oauth_states        NO FORCE ROW LEVEL SECURITY;
ALTER TABLE xero_pending_selections  NO FORCE ROW LEVEL SECURITY;
ALTER TABLE xero_connections         NO FORCE ROW LEVEL SECURITY;
ALTER TABLE xero_sync_attempts       NO FORCE ROW LEVEL SECURITY;
ALTER TABLE xero_sync_operations     NO FORCE ROW LEVEL SECURITY;
ALTER TABLE xero_audit_log           NO FORCE ROW LEVEL SECURITY;
ALTER TABLE xero_settings            NO FORCE ROW LEVEL SECURITY;
ALTER TABLE xero_contacts            NO FORCE ROW LEVEL SECURITY;
