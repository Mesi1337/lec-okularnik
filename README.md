# Leć, Okularnik!

Mini gra na telefon. Cała gra to jeden plik `index.html`.

## Jak wrzucić na GitHub Pages
1. github.com → New repository (Public), np. `lec-okularnik`.
2. Add file → Upload files → przeciągnij `index.html` → Commit.
3. Settings → Pages → Branch: `main`, folder `/ (root)` → Save.
4. Po chwili gra działa pod `https://TWOJ-LOGIN.github.io/lec-okularnik/`.

## Wspólny ranking
Wyniki trzyma Firebase Realtime Database (projekt `lec-okularnik`). Odczyt i dopisywanie wyników są publiczne.

## Zdjęcie bociana
Charles J. Sharp, CC BY-SA 4.0, Wikimedia Commons (tło usuwane w grze).

## Aktualizacje
Przy każdej zmianie podbij `VER` w `index.html` i tę samą liczbę w `version.txt`. Otwarte gry przeładują się same w menu.

## Ekipowe Wordle (`wordle/`)
Jedno słowo dziennie (4–6 liter), 7 prób, wspólny ranking Dan / Oskar / Artur.
Wyniki w tej samej bazie, pod kluczami `scores/wl~gracz~dzień` (`m` = liczba prób, 8 = przegrana).
Lista słów jest zakodowana (base64) w `wordle/index.html`.
