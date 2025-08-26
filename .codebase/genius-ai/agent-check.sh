#!/bin/bash
# Use the new AI Utils GitHub CLI for agent check
if command -v ai-utils-github &> /dev/null; then
    ai-utils-github agent-check
else
    # Fallback to direct pnpm command
    pnpm run build
fi