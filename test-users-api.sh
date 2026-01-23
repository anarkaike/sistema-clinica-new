#!/bin/bash
# Script para testar a API de usuários e verificar se membership.status está sendo retornado

echo "=== Testing Users API ==="
echo ""
echo "Fetching users with memberships..."
echo ""

# Assumindo que você está logado e tem um token válido
# Substitua YOUR_TOKEN pelo token real ou use a sessão do navegador

curl -s "http://localhost:8000/api/users?business_id=1&include=memberships" \
  -H "Accept: application/json" \
  -H "Content-Type: application/json" \
  | jq '.data[0:3] | .[] | {id, name, membership: {status: .membership.status, role: .membership.role.slug}}'

echo ""
echo "=== End of test ==="
