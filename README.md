# Leć, Okularnik!

Mini gra na telefon. Cała gra to jeden plik `index.html`.

## Jak wrzucić na GitHub Pages
1. github.com → New repository (Public), np. `lec-okularnik`.
2. Add file → Upload files → przeciągnij `index.html` → Commit.
3. Settings → Pages → Branch: `main`, folder `/ (root)` → Save.
4. Po chwili gra działa pod `https://TWOJ-LOGIN.github.io/lec-okularnik/`.

## Wspólny ranking (Firebase, darmowy plan)
GitHub Pages nie zapisuje danych, więc wyniki trzyma Firebase.
1. console.firebase.google.com → nowy projekt → Build → Realtime Database → Create (region europe-west1).
2. Zakładka Rules, wklej i opublikuj:

```json
{
  "rules": {
    "scores": {
      ".read": true,
      "$k": {
        ".write": "newData.exists()",
        ".validate": "newData.hasChildren(['n','m']) && newData.child('n').isString() && newData.child('n').val().length <= 14 && newData.child('m').isNumber() && (!data.exists() || newData.child('m').val() >= data.child('m').val())"
      }
    }
  }
}
```

3. Skopiuj adres bazy (https://....firebasedatabase.app) i wklej w `index.html` w linii `const RANKING_URL = "";`.

Uwaga: kto zna link, może dopisać wynik. Do zabawy we trzech wystarczy.
Ta sama ksywka = ten sam wiersz w rankingu.
