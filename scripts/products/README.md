# Ürün kataloğunu yeniden üretmek

Kaynak: Fore Sport fotoğraf klasörü (her stok kodu bir klasör, her renk bir alt klasör)
ve `catalog.py` içindeki elle derlenmiş isim / kategori / kumaş listesi.

```bash
# 1) data/products.json + görsel iş listesi
python3 -I scripts/products/gen.py ~/Downloads/Fore-Sport-Fotograflar-20261125-150546 "$PWD" /tmp/fore-jobs.json
# 2) Fotoğrafları 800×1200 WebP'ye çevir (public/products/…)
node scripts/products/images.mjs /tmp/fore-jobs.json /tmp/fore-dims.json
```

- Yeni bir klasör eklendiğinde `catalog.py` içindeki `P` listesine bir satır ekleyin
  (kod, Türkçe ad, İngilizce ad, cinsiyet, kategori, kumaş); eksik kod varsa betik durur.
- Renk adları `gen.py` içindeki `C` sözlüğüyle İngilizceye çevrilir ve renk örneği (swatch) alır.
- `FEATURED`: ana sayfada ve katalogda en önde gösterilen modeller.
- Renk başına en fazla 5 fotoğraf alınır (`MAX_IMAGES`).
