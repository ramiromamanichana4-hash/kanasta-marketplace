# Kanasta Marketplace

## Ejecutar en Visual Studio Code

1. Abre esta carpeta en VS Code.
2. Instala la extensión **Python** de Microsoft si VS Code te la solicita.
3. Presiona **F5** y selecciona **Kanasta Marketplace (Python)**.
4. Se abrirá la tienda en `http://localhost:5500`.

También puedes abrir la terminal de VS Code y ejecutar:

```sh
python server.py
```

En macOS o Linux, si el comando `python` no existe, usa `python3 server.py`.
Detén el servidor con **Ctrl+C**.

## Modo administrador

El botón **Administrar productos** está al final de la página. Este panel de
demostración agrega, edita y quita productos, pero guarda los cambios solo en
el navegador actual. No tiene inicio de sesión ni publica los cambios para
otros visitantes.

Los pagos de esta tienda son simulados; no cobran ni envían datos.
