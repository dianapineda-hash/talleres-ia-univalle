# Talleres de IA con acceso por usuario

Los dos talleres conservan sus nombres y un programa de lectura de 240 minutos cada uno. Los apartados pueden abrirse en cualquier orden. El estudiante no necesita aportar archivos ni entregar respuestas.

## Publicación

El aula se sirve desde Node en el espacio Vicedecanatura de Render. El servidor comprueba la sesión antes de entregar las páginas y los módulos que contienen los casos. Las cuentas de IA Hub y del aula son independientes.

El sitio estático anterior distribuye páginas de acceso a la nueva dirección. Su construcción no incluye los módulos de contenido ni las aplicaciones antiguas. Los archivos anteriores permanecen en el repositorio para mantenimiento; no se sirven desde el aula.

Aula: https://aula-ia-univalle.onrender.com/aula/
Administración: https://aula-ia-univalle.onrender.com/aula/administracion.html
Rama desplegada del aula: codex/aula-con-acceso. El sitio estático conserva main y ejecuta build.mjs.

## Cuentas

La administradora crea participantes con nombre, correo y usuario. El panel genera una contraseña temporal que debe cambiarse al ingresar. Permite restablecer contraseñas y desactivar cuentas. No hay registro abierto. Las contraseñas emplean scrypt con sal por cuenta. La cookie es HttpOnly, Secure en producción y SameSite=Strict. Las sesiones caducan y se invalidan al cambiar contraseña o desactivar la cuenta.

## Recepción de contenidos

Los casos y sus explicaciones se presentan como material de lectura, sin formularios de respuesta ni controles de realización. La apertura se registra como En lectura. Al llegar al marcador final del apartado en pantalla, con la pestaña visible, se registra Finalizado. Se excluye la pausa. El participante no necesita pulsar Guardar ni entregar tareas.

La tabla workshop_reading conserva una fila por participante, taller y apartado, con completed y completion_source, sin fechas, horarios ni duración. GET /api/reading consulta los estados; POST /api/reading registra una apertura sin finalizar. POST /api/reading/complete registra finalización con origen end_of_section. Las correcciones confirmadas por administración conservan el origen admin_confirmation en el registro y la API. La constancia y el CSV muestran «Verificado» para ambas fuentes de finalización; los registros sin una fuente válida indican «No informada». El servidor valida el apartado y obtiene la identidad de la sesión. Las rutas anteriores /api/progress y /api/pulse siguen devolviendo 410. No se usan pulsos ni almacenamiento del navegador.

La administración gestiona las cuentas y muestra seis contenidos por taller como Finalizado, En lectura o Pendiente. El taller aparece Finalizado cuando sus seis contenidos tienen completed=true; la pausa no forma parte del cálculo. Las aperturas anteriores permanecen En lectura y no se convierten automáticamente en finalización. La constancia no evalúa aprendizaje ni acredita tiempo cursado. La duración de cuatro horas describe el programa.

Al confirmarse la finalización de los seis contenidos, el estado del taller queda disponible en administración. El participante continúa consultando las lecturas y los recursos sin una pantalla de cierre. La aplicación no envía correos ni emite certificados automáticamente.

Los datos históricos que pudieran existir en la tabla de progreso no se consultan ni se modifican con este cambio. Los proveedores de alojamiento pueden conservar registros técnicos ajenos a las tablas del aula.

## Datos y operación

Configure WORKSHOP_DATABASE_URL como secreto de Render, WORKSHOP_ORIGIN como origen autorizado y NODE_ENV=production. No se conservan avances en el disco del servidor ni en almacenamiento del navegador. La base pertenece al proyecto talleres-ia-univalle de Neon, con ramas separadas de producción y validación.

Las migraciones numeradas están en migrations/ y se aplican en orden. workshop-provision.mjs recibe configuración por entrada protegida para preparar el esquema, validar persistencia en una rama de prueba o crear la primera administradora. No ejecute pruebas con personas ficticias en producción. El archivo de credenciales generado se excluye de Git.

El proceso utiliza una instancia. Reiniciar exige ingresar de nuevo y conserva las cuentas. Una caída de la base impide autenticar. El panel de cuentas exige administración.

## Comprobaciones

npm test comprueba contenido y acceso. workshop-integration.mjs verifica el flujo HTTP con una base de prueba y reinicio del proceso. npm run build prepara la pasarela estática. npm start inicia el aula y requiere conexión. /healthz indica disponibilidad.

Las lecturas permanecen en las fuentes editoriales. Los DOI permiten buscarlas en Web of Science; el registro individual permanece pendiente de consulta institucional. Los vídeos se reproducen por elección del participante. Los casos de aprendizaje no representan hallazgos de las lecturas.
