#!/bin/sh
# Rebuild the generated data of the Quran app, in the order the README gives.
# Usage: ./rebuild-all.sh /path/to/quran-checkout
# Every step whose generator is not in this folder yet says so plainly instead of pretending.
set -e
REPO="${1:?usage: ./rebuild-all.sh /path/to/quran-checkout}"
HERE=$(cd "$(dirname "$0")" && pwd)
cd "$REPO"

echo "1-2. text and print text: fetched once and committed, not regenerated here"
echo "3.   mushaf-v1421j.json: GENERATOR MISSING - see README, rebuild this first"
echo "4.   pages.json / ahzab.json: GENERATOR MISSING - see README"
echo "5.   qcf-codes.json: GENERATOR MISSING - see README"
echo "6.   tajweed / tafkhim / marked: GENERATOR MISSING - frozen, do not regenerate casually"

echo "8.   waqf.json"
python3 "$HERE/waqfmap.py"

echo "9.   proof.html"
python3 "$HERE/proofgen.py" "$REPO" "$REPO/staging/proof.html"

echo "10.  sources.html note"
python3 "$HERE/sources_fix.py"

echo
echo "done. The steps marked MISSING must be rebuilt and made to reproduce the shipped"
echo "file byte for byte before this script can be called complete."
