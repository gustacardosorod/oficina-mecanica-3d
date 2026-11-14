#!/usr/bin/env sh
cd "$(dirname "$0")" || exit 1
echo "Acesse http://localhost:8000 no navegador"
python3 -m http.server 8000
