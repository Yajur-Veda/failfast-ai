#!/bin/sh
# Sandbox entrypoint — keeps container alive for exec commands
echo "FailFast AI sandbox ready"
exec "$@"
