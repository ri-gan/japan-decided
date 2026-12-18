#!/usr/bin/env bash
# Download the router model from GitHub Releases, join the two parts, check it, and load it into Ollama.
# Run from the repository folder:  bash scripts/get_model.sh
set -euo pipefail

REPO="ri-gan/japan-decided"
TAG="v1.0"
NAME="japan_decided_q4_k_m.gguf"
SHA256="31caf6dd7d507a8372a9ec1f768b3a43ceda056c805c99c4c3cce0a5eff3eac4"

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
MODELS="$ROOT/models"
OUT="$MODELS/$NAME"
mkdir -p "$MODELS"

command -v ollama >/dev/null || { echo "Ollama is not installed. Install it from https://ollama.com/download and run this again." >&2; exit 1; }

sha() { if command -v sha256sum >/dev/null; then sha256sum "$1" | cut -d' ' -f1; else shasum -a 256 "$1" | cut -d' ' -f1; fi; }

if [ -f "$OUT" ] && [ "$(sha "$OUT")" = "$SHA256" ]; then
  echo "Model already downloaded: $OUT"
else
  for p in "$NAME.part1" "$NAME.part2"; do
    [ -f "$MODELS/$p" ] && continue
    echo "Downloading $p (about 1.2 GB)..."
    if command -v gh >/dev/null; then
      # Works while the repository is private, if you are signed in with gh.
      gh release download "$TAG" --repo "$REPO" --pattern "$p" --dir "$MODELS"
    else
      curl -fL -o "$MODELS/$p" "https://github.com/$REPO/releases/download/$TAG/$p"
    fi
  done
  echo "Joining the parts..."
  cat "$MODELS/$NAME.part1" "$MODELS/$NAME.part2" > "$OUT"
  if [ "$(sha "$OUT")" != "$SHA256" ]; then
    rm -f "$OUT"
    echo "The joined file does not match. Delete models/$NAME.part1 and part2, then run this again." >&2
    exit 1
  fi
  rm -f "$MODELS/$NAME.part1" "$MODELS/$NAME.part2"
fi

echo "Loading into Ollama as japan-decided..."
ollama create japan-decided -f "$ROOT/ollama/Modelfile"
echo "Done. Next: see RUN.md, step 2."
