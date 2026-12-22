#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
repo=https://github.com/FrankAsanteVanLaarhoven/Equora.git
bundle="$PWD/Equora.bundle"
ref=$(git bundle list-heads "$bundle" refs/heads/main | awk '{print $1}')
[[ "$ref" =~ ^[a-f0-9]{40}$ ]] || exit 1
folder="Equora-$ref"
if [ ! -e "$folder" ]; then
  git clone -b main "$bundle" "$folder"
  git -C "$folder" remote remove origin
  git -C "$folder" remote add origin "$repo"
fi
cd "$folder"
test "$(git rev-parse HEAD)" = "$ref"
test -z "$(git status --porcelain)"
git fsck --no-dangling
echo "Publishing $ref to $repo"
if git push "$repo" "$ref:refs/heads/main" &&
   [ "$(git ls-remote "$repo" refs/heads/main | awk '{print $1}')" = "$ref" ]; then
  echo "GitHub main verified at $ref"
else
  echo "GitHub push unverified. Check your GitHub sign-in and repository access. Continuing locally."
fi
if [ -n "${IOS_TEAM:-}" ]; then
  bash workstation/iphone.sh install
else
  bash workstation/iphone.sh open
fi
