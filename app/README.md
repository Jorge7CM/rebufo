# Rebufo · app Android

App Expo que abre el juego (https://jorge7cm.github.io/rebufo/) a pantalla completa y en horizontal.
Durante las pruebas el juego se carga desde la web: lo que se sube a la web se ve al cerrar y abrir la app.

- Código: `App.js` (WebView), `app.json` (nombre, icono, horizontal, barras ocultas).
- El APK lo compila GitHub Actions (`.github/workflows/app-android.yml`) al cambiar algo en `app/`
  y lo deja en la descarga `app-pruebas`:
  https://github.com/jorge7cm/rebufo/releases/download/app-pruebas/Rebufo.apk
- Iconos: `assets/` (dibujo propio, sin marcas).
