# devlinks — Link-sharing app

Aplicación adaptable para crear un perfil de enlaces, desarrollada como parte de un reto de [Frontend Mentor](https://www.frontendmentor.io/). Incluye editor, vista previa de teléfono y pantallas de acceso.

- **Repositorio:** [AndresAntelo21/link-sharing-app](https://github.com/AndresAntelo21/link-sharing-app)
- **Sitio publicado:** todavía no disponible. La aplicación está preparada para ejecutarse en local.

## Tecnologías

- Next.js App Router, React y TypeScript
- Tailwind CSS y CSS para estilos adaptables
- Motion para transiciones que respetan la preferencia de movimiento reducido
- Vitest para pruebas de la lógica de enlaces y almacenamiento

## Funcionalidades

- Agregar, editar, eliminar y reordenar enlaces mediante arrastre o botones.
- Validar la URL contra la plataforma seleccionada y mostrar la vista previa en el teléfono.
- Editar nombre, correo y fotografía, con validación de campos obligatorios.
- Ver el perfil en una pantalla de vista previa y copiar la dirección local.
- Crear una cuenta local e iniciar o cerrar sesión. El perfil y los enlaces se separan por cuenta en el navegador.
- Usar la interfaz en escritorio, tableta y móvil.

## Desarrollo local

Requiere Node.js y npm. En la carpeta del proyecto:

```bash
npm install
npm run dev
```

Abre [localhost:3000](http://localhost:3000). Si el puerto está ocupado, Next.js indicará otro disponible. Para ejecutar las pruebas y comprobar tipos:

```bash
npm test
npx tsc --noEmit
```

## Datos y limitaciones

Los enlaces, el perfil y la imagen se guardan en `localStorage` del navegador; no se sincronizan entre dispositivos y pueden perderse si se borran los datos del navegador. Las cuentas y sesiones se guardan en `.devlinks-data/accounts.json` en la computadora que ejecuta el servidor. Ese directorio está excluido de Git.

La autenticación y la persistencia están diseñadas **solo para desarrollo local**. No proporcionan cuentas alojadas, recuperación de contraseña ni perfiles públicos compartibles. El botón de compartir copia la URL local, que no permite a otra persona ver el perfil. Para producción harían falta almacenamiento persistente, autenticación y gestión de sesiones adecuados, además de rutas públicas para perfiles.

## Decisiones y aprendizaje

La vista previa se actualiza con los cambios del editor; el botón Save guarda la sección activa. La selección de plataformas evita repetir las ya usadas cuando existe otra disponible. El arrastre se complementa con controles de teclado para ordenar los enlaces. La subida de imágenes usa FileReader y conserva la imagen en el navegador.

Separar la validación de enlaces, el orden y las claves de almacenamiento de la interfaz permite probar esos comportamientos de forma aislada. Las pruebas actuales cubren esas reglas; todavía falta cobertura de componentes, flujos de cuentas y pruebas de extremo a extremo.

## Próximos pasos

- Incorporar almacenamiento y autenticación aptos para producción.
- Crear perfiles públicos con enlaces compartibles.
- Ampliar las pruebas a formularios, sesiones, accesibilidad y navegación en distintos dispositivos.
