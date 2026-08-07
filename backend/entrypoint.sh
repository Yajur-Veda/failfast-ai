#!/bin/sh
# Sandbox entrypoint — keeps container alive for exec commands
echo "AI Agent Crash Test Sandbox ready"
exec "$@"
