python3 -m http.server 8085 -b 127.0.0.1 -d dist >/dev/null 2>&1 &
pid=$!
trap 'kill $pid' EXIT
node check.mjs
