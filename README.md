# Kanasta Marketplace

## Ejecutar (elige una opción)
**A. Sin servidor (la más simple):** haz doble clic en `index.html`. Funciona directo en el navegador.

**B. Visual Studio Code:** Archivo > Abrir carpeta > `kanasta` > F5 > elige "Tienda (Chrome, sin servidor)" o Edge.

**C. Con servidor local (localhost):** doble clic en `iniciar.bat` (necesita Node.js o Python), o en la terminal de VS Code: `node server.js` y abre http://localhost:5500.
Si el navegador dice "localhost rechazó la conexión", el servidor no está corriendo: déjalo abierto mientras usas la página.

## Estructura
- `index.html`: la página
- `css/styles.css`: estilos
- `js/app.js`: catálogo, favoritos y carrito
- `js/pagos.js`: métodos de pago

## Importante
Los pagos son simulados: no cobran ni envían datos. Para cobrar de verdad necesitas
una pasarela (Culqi, Izipay, Niubiz o Mercado Pago) y un servidor propio.

## Imágenes
Abre `fotos.html`, descarga cada foto y guárdala en `img/` con el nombre indicado (1.jpg a 26.jpg).
Si falta alguna, se muestra su ilustración.
