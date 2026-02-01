# Frontend - Gestión de Productos

Frontend simple con HTML, Bootstrap 5 y JavaScript puro para consumir la API de productos en Python + PostgreSQL.

## 🎨 Características

- ✅ Interfaz moderna con Bootstrap 5
- ✅ CRUD completo de productos
- ✅ Verificación de estado de la API
- ✅ Configuración dinámica de URL de API
- ✅ Alertas y notificaciones
- ✅ Diseño responsivo
- ✅ Sin frameworks pesados (solo HTML/CSS/JS)

## 🚀 Despliegue en Railway

### Opción 1: Despliegue separado (Recomendado)

1. **Subir a GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <tu-repo-url>
   git push -u origin main
   ```

2. **En Railway:**
   - Click "+ New" → "Deploy from GitHub repo"
   - Selecciona tu repositorio
   - Railway detectará automáticamente `package.json`
   - Desplegará usando el comando `npm start`

3. **Configurar en el frontend:**
   - Una vez desplegado, abre tu frontend
   - Ingresa la URL de tu API backend: `https://web-production-d7e5.up.railway.app`
   - Click "Guardar"
   - ¡Listo para usar!

### Opción 2: Desde Railway CLI

```bash
railway init
railway up
```

## 💻 Desarrollo local

1. **Abrir directamente en el navegador:**
   - Simplemente abre `index.html` en tu navegador
   - Configura la URL de tu API
   - ¡Ya puedes usarlo!

2. **Con servidor HTTP (opcional):**
   ```bash
   npm install
   npm run dev
   ```
   Se abrirá en `http://localhost:8080`

## 🔧 Configuración

Al abrir el frontend por primera vez:

1. Ingresa la URL de tu API en el campo de configuración
2. Ejemplo: `https://web-production-d7e5.up.railway.app`
3. Click en "Guardar"
4. El indicador de estado debe cambiar a verde "Conectado"

## 📝 Funcionalidades

### Gestión de Productos
- ➕ Crear nuevos productos
- ✏️ Editar productos existentes
- 🗑️ Eliminar productos
- 📋 Listar todos los productos
- 🔄 Actualizar lista

### Información del Producto
- Nombre
- Descripción
- Precio
- Stock
- Estado (En stock / Agotado)

## 🌐 URLs de ejemplo

**Backend API:**
```
https://web-production-d7e5.up.railway.app
```

**Frontend desplegado:**
```
https://frontend-products-production-xxxx.up.railway.app
```

## 📦 Estructura del proyecto

```
frontend-products/
├── index.html          # Página principal
├── app.js             # Lógica de la aplicación
├── package.json       # Configuración para Railway
└── README.md          # Este archivo
```

## 🎯 Características técnicas

- **Bootstrap 5.3.2**: Framework CSS
- **Bootstrap Icons**: Iconos
- **Fetch API**: Peticiones HTTP
- **LocalStorage**: Guardar configuración
- **http-server**: Servidor estático para producción

## 🐛 Troubleshooting

### "Error de conexión" en el estado
- Verifica que la URL de la API sea correcta
- Asegúrate de que el backend esté desplegado y corriendo
- Verifica que el backend tenga CORS habilitado (ya lo tiene)

### Los productos no se cargan
- Verifica que el backend tenga PostgreSQL conectado
- Revisa la consola del navegador (F12) para ver errores
- Verifica que la URL de la API no termine con `/`

### Error 404 al crear producto
- Verifica que la URL de la API esté correctamente configurada
- Asegúrate de que el backend esté respondiendo en `/api/products`

## 📄 Licencia

Este proyecto es de código abierto y está disponible para uso educativo.

## 👨‍💻 Autor

Creado como frontend de ejemplo para la API Python + PostgreSQL en Railway.
