#!/usr/bin/env bash
set -euo pipefail

DOMAINS=(
  "https://dev.alphaclinics.servinder.com.br/login"
  "https://hmg.alphaclinics.servinder.com.br/login"
  "https://alphaclinics.servinder.com.br/login"
)

failed=0
for url in "${DOMAINS[@]}"; do
  if curl -fsS -I "$url" > /dev/null; then
    echo "OK  $url"
  else
    echo "FAIL $url" >&2
    failed=1
  fi
done

exit $failed
