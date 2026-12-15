# Forja de personajes y mesa de aventura

La Forja original permanece en /. La aventura compartida se encuentra en /aventura/.

## Netlify
Conecta este repositorio y la rama main. El archivo netlify.toml declara npm run build, dist y netlify/functions. Netlify instala @netlify/blobs automáticamente. En la configuración del proyecto, añade una variable de entorno **DM_PIN** (alcance Functions o todos los alcances); elige el PIN acordado en privado. Despliega nuevamente. No guardes el PIN en GitHub ni en el frontend. El almacenamiento es un store de Netlify Blobs por sitio, no por despliegue.

## Cómo jugar
1. El DM abre /aventura/, introduce el PIN y crea una mesa.
2. Copia el enlace de jugadora y compártelo. Andromeda entra sin PIN.
3. Cada acción confirmada se guarda en el servidor. Conserva el enlace o código de mesa para retomar: el DM usa el código + PIN; la jugadora usa su enlace.
4. El tablero se sincroniza por consultas cada 3.5 segundos mientras la pestaña está visible. Una acción simultánea que entra en conflicto se rechaza para que se reintente.
5. El DM revela fichas, dirige escenas, registra botín y puede improvisar personajes. El jugador puede mover su ficha, atacar, lanzar los poderes automatizados, comprar comida y enviar intenciones.

## Límites
Mesa cooperativa privada por enlace, no un servicio multijugador competitivo; un PIN de cuatro cifras es débil. No compartas el enlace fuera de la pareja. El repositorio público contiene la historia fuente: la interfaz de jugadora oculta notas y criaturas, pero alguien que lea el código puede ver spoilers. El motor automatiza reglas seleccionadas, no todo D&D. El DM resuelve acciones especiales, cobertura, reacciones, reglas caseras y conjuros nuevos que todavía no estén automatizados. Los mapas son tableros esquemáticos de casillas, no ilustraciones pintadas. Verifica el despliegue y la sincronización real con dos navegadores después de configurar DM_PIN.

## Pruebas
npm test
