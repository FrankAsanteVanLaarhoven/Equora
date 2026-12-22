#!/bin/sh
# Read only. Do not start daemons, install packages, or alter local models.
set -u
uname -sm
df -h "$HOME"
for binary in brew uv python3 node cargo ollama ffmpeg piper swift xcodebuild pod; do
 printf '%s ' "$binary"
 command -v "$binary" || printf 'not on PATH\n'
done
for dir in "$HOME" "$HOME/Developer" "$HOME/Projects" "$HOME/Documents"; do
 for f in "$dir"/*[Jj]arvis* "$dir"/*[Hh]olomat* "$dir"/*VoiceStudio*; do
 [ ! -d "$f" ] || printf 'Project %s\n' "$f"
 done
done
for port in 4719 11434 3900; do
 printf 'Loopback port %s ' "$port"
 curl --noproxy '*' --connect-timeout 1 -m 2 -s -o /dev/null -w '%{http_code}\n' "http://127.0.0.1:$port/" || echo 'unreachable'
done
