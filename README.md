# Rick and Morty App - Consumo de API Angular
### Autor: CRISTIAN DAVID MEDINA HERNÁNDEZ
### Código: 90108
### Fecha: Primera entrega 25/02/2026
## Proyecto académico para la asignatura Electiva II
### Descripción del proyecto:
Esta aplicación web permite explorar el universo de Rick and Morty mediante el consumo de su API pública. Los usuarios pueden:
- Ver una lista de personajes con información básica
- Buscar personajes por nombre
- Filtrar personajes por estado (Alive/Dead/Unknown)
- Navegar por páginas de resultados
- Ver detalles completos de cada personaje
## Requisitos previos:
|   Herramienta | Versión Mínima  | Verificación |
|---|---|---|
|Node.js|22.x|node -v|
|npm|10.x|npm -v|
|Git|2.x|git -v|
## Dependencias del proyecto
Las dependencias de instalan automáticamente con `npm install`
```json
{
  "@angular/core": "^21.0.0",
  "@angular/common": "^21.0.0",
  "@angular/router": "^21.0.0",
  "@angular/forms": "^21.0.0",
  "rxjs": "^7.8.0",
  "zone.js": "^0.14.0"
}
```
## Instalación y despliegue
### 1. Clonar el repositorio
```bash
git clone https://github.com/cdmedinah-unincca/cdmhincca-rickmorty-app.git
cd cdmhincca-rickmorty-app
```
### 2. instalar dependencias
```bash
npm install
```
### 3. Ejecutar en modo desarrollo
```bash
# Usando Angular CLI local (solo para este proyecto)
npx ng serve

# O con script de package.json (modo global)
npm start
```
## Estructura del proyecto
```bash
cdmhincca-rickmorty-app/
├── src/
│   ├── app/
│   │   ├── models/
│   │   │   └── character.model.ts        # Interfaces de tipos
│   │   ├── services/
│   │   │   └── character.ts              # Servicio de API
│   │   ├── components/
│   │   │   ├── header/                   # Header de la app
│   │   │   ├── footer/                   # Footer con datos
│   │   │   ├── character-list/           # Lista de personajes
│   │   │   └── character-detail/         # Detalle de personaje
│   │   ├── app.ts                        # Componente raíz
│   │   ├── app.html                      # Template raíz
│   │   ├── app.config.ts                 # Configuración global
│   │   └── app.routes.ts                 # Definición de rutas
│   ├── styles.css                        # Estilos globales
│   └── index.html                        # HTML principal
├── angular.json                          # Configuración de Angular
├── package.json                          # Dependencias y scripts
├── tsconfig.json                         # Configuración de TypeScript
└── README.md                             # Este archivo
```
## Características implementadas
### Requisitos mínimos
| Consumo de API | Estado | Descripción |
|---|---|---|
|Consumo de API|Ok|HttpClient con endpoint `/api/character`|
|Mostrar lista|Ok|*ngFor con interpolación {{}}|
|Información básica|Ok|Imagen, nombre, estado, especie|
|Tarjetas (cards)|Ok|Diseño con Bootstrap 5|
|Repositorio GitHub|Ok|Código versionado y público|
|Servicio dedicado|Ok|`character.ts`|
|Manejo de carga|Ok|Spinner y mensaje "Cargando..."|
### Nivel extra
| Consumo de API | Estado | Descripción |
|---|---|---|
|Buscador por nombre|Ok|`?name=`|
|Filtro por estado|Ok|Select con Vivo/Muerto/Desconocido|
|Diseño personalizado|Ok|Paleta de colores azules, header con logo y footer con datos personales|
|Paginación informativa|Ok|"Página X de Y" + total|
|Vista de detalle|Ok|Routing con parámetro `:id`|
## Endpoints utilizados
| Endpoint | Método | Descripción |
|---|---|---|
|`/api/character`|GET|Lista de personajes (paginada)|
|`/api/character/{id}`|GET|Detalle de un personaje|
|`/api/character/?name={name}`|GET|Filtrar por nombre|
|`/api/character/?status={status}`|GET|Filtrar por estado|
## Capturas de pantalla
### Vista principal - Lista de personajes
![Lista de personajes](/docs/character-list.png)
![Filtro por estado](/docs/character-by-status.png)
![Filtro por nombre](/docs/character-by-name.png)
### Vista de detalle - Información detallada de un personaje
![Detalle personaje](/docs/character-detail.png)