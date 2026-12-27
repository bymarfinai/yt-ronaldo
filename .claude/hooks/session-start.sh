#!/bin/bash
# Awal sesi: perbarui daftar pusat aset (katalog/) dari main dan semua cabang di GitHub, lalu tulis satu baris ringkasan.
# Hanya berkas yang berubah yang dibaca ulang (simpanan di dist/katalog/), jadi biasanya selesai dalam beberapa detik. Tidak mengubah berkas repo.
set -uo pipefail
cd "${CLAUDE_PROJECT_DIR:-.}"
masuk=$(cat 2>/dev/null || true)
case "$masuk" in *'"source":"compact"'* | *'"source": "compact"'* | *'"source":"clear"'* | *'"source": "clear"'*) exit 0 ;; esac
command -v node >/dev/null 2>&1 || exit 0
[ -f katalog/katalog.cjs ] || exit 0
# daftar aset bukan syarat kerja: kalau gagal atau lama, sesi tetap jalan
timeout 60 node katalog/katalog.cjs mulai 2>/dev/null || true
