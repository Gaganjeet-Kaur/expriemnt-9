#!/bin/sh
set -eu

escape_json() {
  printf '%s' "$1" | sed 's/\\/\\\\/g; s/"/\\"/g'
}

APP_NAME_VALUE=$(escape_json "${APP_NAME:-React Docker Experiment}")
API_BASE_URL_VALUE=$(escape_json "${API_BASE_URL:-http://localhost:3000}")
APP_ENV_VALUE=$(escape_json "${APP_ENV:-production}")

cat > /usr/share/nginx/html/env-config.js <<EOF
window.__ENV__ = {
  APP_NAME: "${APP_NAME_VALUE}",
  API_BASE_URL: "${API_BASE_URL_VALUE}",
  APP_ENV: "${APP_ENV_VALUE}"
}
EOF
