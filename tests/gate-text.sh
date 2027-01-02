#!/bin/sh
# بوابة النص والتخطيط (بديل تدقيق التجويد). تشغّل خادم المجلد وتنفّذ gate-text.mjs.
cd /workspace/qb/stage && (python3 -m http.server 8771 >/tmp/gate-text-srv.log 2>&1 &) ; sleep 1.5
node /workspace/qb/tests/gate-text.mjs; RC=$?
pkill -f "http.server 8771" || true
exit $RC
