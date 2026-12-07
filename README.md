# English 90 · Programa de Inglés en 3 Meses (iPhone e iPad)

Aplicación web progresiva (PWA) diseñada para **iPhone y iPad** que organiza un programa real de **90 días (12 semanas)** en **3 pilares diarios**:
1. **Gramática**: Regla práctica del día, errores típicos español ↔ inglés, test rápido y constructor táctil de frases.
2. **Vocabulario**: 450 expresiones esenciales (5 por día) con pronunciación, audio nativo US/UK y repaso inteligente mediante **Repetición Espaciada (SM-2)**.
3. **Escucha mediante Vídeos**: 90 vídeo-escenas interactivas 16:9 con el **método 3 pasadas** (sin subtítulos → subtítulos EN → EN+ES + Shadowing), autograbación con micrófono, reproductor de vídeos propios del iPhone/iPad, enlaces YouTube y canales oficiales recomendados.

## Cómo usarla en tu iPhone o iPad

### Opción 1 · Enlace fijo HTTPS (GitHub Pages)
Abre el enlace publicado de **GitHub Pages** en **Safari** desde tu iPhone o iPad y pulsa **Compartir → “Añadir a pantalla de inicio”**. Funciona desde cualquier lugar (casa, trabajo, 5G y sin conexión con *Service Worker*), con los **1.563 audios en inglés de Inglaterra HD** pre-generados incluidos.

### Opción 2 · Servidor local en tu Mac
1. Inicia el servidor local desde esta carpeta:
   ```bash
   npm start
   ```
2. Verás en consola la dirección de tu red Wi-Fi (por ejemplo `http://192.168.1.XX:4173`).
3. Abre **Safari** en tu iPhone o iPad (en la misma Wi-Fi) y entra en esa dirección.

## Sincronización entre iPhone y iPad

En **Programa → iPhone / iPad y Sync** puedes:
- Descargar una copia `.json` en **Archivos / iCloud Drive** y cargarla en tu otro dispositivo.
- O copiar el código rápido `ENG90:...` usando el Portapapeles Universal de Apple.

## Pruebas

```bash
npm test
```
