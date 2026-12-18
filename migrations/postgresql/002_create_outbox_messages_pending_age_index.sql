-- no-transaction
-- The index the outbox poller needs to claim the oldest pending rows first. Without it the
-- poller serves message groups in name order under a backlog (a group whose name sorts last
-- waits for every other group), and ungrouped rows wait behind every grouped row.
--
-- Built CONCURRENTLY, so the application keeps writing while it builds; CREATE INDEX
-- CONCURRENTLY cannot run inside a transaction block, so this migration must run outside one.
-- Flyway recognises the statement and does so; sqlx reads the "no-transaction" line above;
-- with another tool, use its setting for a migration without a transaction. On a table that
-- exists already, `logres outbox create-index` runs the same statement.
--
-- A failed or cancelled build leaves an INVALID index, which IF NOT EXISTS then passes over:
-- DROP INDEX CONCURRENTLY idx_outbox_messages_pending_age; and run this again.
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_outbox_messages_pending_age
    ON outbox_messages (created_at, id)
    WHERE status = 0;
