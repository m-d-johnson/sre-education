// Preloaded (node --import) into servers the tests start: exit cleanly on SIGTERM, so Node writes
// the coverage of what they ran.
process.on('SIGTERM', () => process.exit(0))
