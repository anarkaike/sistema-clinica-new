#!/bin/bash

# Install git hooks for Resource conformance checks

HOOK_DIR="$(git rev-parse --git-dir)/hooks"

echo "📍 Installing git hooks to: $HOOK_DIR"

# Create pre-commit hook
cat > "$HOOK_DIR/pre-commit" << 'HOOK'
#!/bin/bash

# Pre-commit hook: Resource Conformance Check
# Prevents commits that violate Resource conformance patterns

STAGED_RESOURCES=$(git diff --cached --name-only --diff-filter=ACM | grep "app/Http/Resources" | grep "\.php$")

if [ -z "$STAGED_RESOURCES" ]; then
    exit 0
fi

echo "🔍 Checking Resource conformance..."

# Run linting script
output=$(php scripts/lint-resources.php 2>&1)
exit_code=$?

echo "$output"

if [ $exit_code -ne 0 ]; then
    echo "❌ Resource conformance check failed!"
    echo "Please fix violations before committing."
    exit 1
fi

exit 0
HOOK

chmod +x "$HOOK_DIR/pre-commit"

echo "✅ Git hooks installed successfully!"
echo ""
echo "Hooks installed:"
echo "  - pre-commit: Validates Resource conformance before each commit"
echo ""
echo "To skip hooks (not recommended):"
echo "  git commit --no-verify"
