default:
    @just --list

# Install the locked development dependencies
setup:
    bun install --frozen-lockfile

# Start the development preview
run *args:
    bun run dev {{ args }}

# Run every check without changing files
check: glossary-check
    bun run biome check src
    bun run tsc
    bun test

# Check the YAML window in Playwright Chromium with a synthetic configuration
test-yaml:
    bun run scripts/check-yaml-dialog.ts

# Photograph the interface again for the glossary, or only the given codes
glossary *args:
    node glossary/refresh.mjs {{ args }}

# Check that glossary entries, captures and pictures agree
glossary-check:
    node glossary/refresh.mjs --offline

# Remove ignored, reinstallable outputs and expired scratch files
clean:
    #!/bin/sh
    set -eu
    git config --no-includes --file .cleanup --list >/dev/null
    targets=$(git config --no-includes --file .cleanup --get-all clean.path) || test "$?" -eq 1
    printf '%s\n' "$targets" | while IFS= read -r target; do
        case "$target" in
            '') continue ;;
            /*|../*|*/../*|*/..|..|.|./*|*/./*) exit 1 ;;
            */) [ -d "$target" ] && [ ! -L "${target%/}" ] || continue ;;
            *) [ -f "$target" ] && [ ! -L "$target" ] || continue ;;
        esac
        git --literal-pathspecs clean -fdX -- "$target"
    done
    if [ -d .tmp ] && [ ! -L .tmp ] && git check-ignore -q -- .tmp/; then
        find .tmp -xdev -mindepth 1 -maxdepth 1 -type f -mtime +0 -ctime +0 \
            -exec git --literal-pathspecs clean -fX -- {} +
    fi
