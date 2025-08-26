# 🇨🇱 Feriados de Chile

Una aplicación web interactiva que muestra los feriados oficiales de Chile del año actual, demostrando tres métodos diferentes para realizar peticiones HTTP: **jQuery**, **Fetch API** y **Axios**.

## 📋 Descripción del Proyecto

### Actividad Original
**Consumo de APIs con Javascript**

Se desarrolló un sitio web que permite conocer los feriados de Chile para el año actual, consumiendo la API de FeriadosApp. El proyecto cumple con todos los requerimientos solicitados y los extiende con funcionalidades adicionales.

### Requerimientos Cumplidos
✅ **Cargar jQuery, Axios y Fetch** en el proyecto con estructura HTML básica  
✅ **Crear código para consumir la API** con tres métodos diferentes  
✅ **Mostrar datos en tabla HTML** con información detallada  
✅ **Usar librería CSS** (Bootstrap 5) para diseño responsive  

## ✨ Características Implementadas

- **Múltiples métodos HTTP**: jQuery AJAX, Fetch API y Axios
- **Estadísticas en tiempo real**: Total de feriados, feriados irrenunciables y civiles
- **Filtrado inteligente**: Opción para mostrar solo feriados irrenunciables
- **Interfaz responsive**: Diseño adaptable con Bootstrap 5
- **Información detallada**: Fecha, día de la semana, nombre, tipo e irrenunciabilidad
- **Manejo de errores**: Mensajes informativos en caso de fallos
- **Loader animado**: Indicador visual durante las peticiones

## 🛠️ Tecnologías Utilizadas

### Frontend
- **HTML5**: Estructura semántica
- **CSS3**: Estilos personalizados con animaciones
- **Bootstrap 5**: Framework CSS para diseño responsive
- **Font Awesome**: Iconografía

### JavaScript
- **jQuery 3.6.0**: Manipulación del DOM y peticiones AJAX
- **Fetch API**: API nativa del navegador para peticiones HTTP
- **Axios**: Librería para peticiones HTTP basada en promesas

### API Externa
- **FeriadosApp API**: `https://api.boostr.cl/feriados/en.json`

## 📁 Estructura del Proyecto

```
M5AE5-ABP4/
├── assets/
│   ├── css/
│   │   └── style.css          # Estilos personalizados
│   ├── img/                   # Directorio para imágenes
│   └── js/
│       └── script.js          # Lógica principal de la aplicación
├── index.html                 # Página principal
└── README.md                  # Documentación del proyecto
```

## 🚀 Instalación y Uso

### Requisitos Previos
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Conexión a internet (para CDNs y API)

### Instrucciones de Instalación

1. **Clonar o descargar el proyecto**
   ```bash
   git clone [URL_DEL_REPOSITORIO]
   cd M5AE5-ABP4
   ```

2. **Abrir la aplicación**
   - Abrir `index.html` en un navegador web
 

3. **Usar la aplicación**
   - Seleccionar uno de los tres métodos disponibles
   - Ver los feriados cargados en la tabla
   - Usar el filtro para mostrar solo feriados irrenunciables

## 💻 Funcionalidades Principales

### Métodos de Petición HTTP

#### 1. jQuery AJAX
```javascript
$.ajax({
    url: apiUrl,
    method: 'GET',
    dataType: 'json',
    success: function(data) { /* ... */ },
    error: function(xhr, status, error) { /* ... */ }
});
```

#### 2. Fetch API
```javascript
fetch(apiUrl)
    .then(response => response.json())
    .then(data => { /* ... */ })
    .catch(error => { /* ... */ });
```

#### 3. Axios
```javascript
axios.get(apiUrl)
    .then(response => { /* ... */ })
    .catch(error => { /* ... */ });
```

### Características de la Interfaz

- **Estadísticas dinámicas**: Contadores que se actualizan automáticamente
- **Tabla interactiva**: Headers fijos y hover effects
- **Filtrado en tiempo real**: Sin necesidad de recargar datos
- **Responsive design**: Adaptable a diferentes tamaños de pantalla
- **Manejo de estados**: Loading, success y error states

## 📊 API de Datos

La aplicación consume la API de FeriadosApp que proporciona:

```json
{
  "data": [
    {
      "date": "2024-01-01",
      "title": "Año Nuevo",
      "type": "Civil",
      "unavoidable": true
    }
  ]
}
```

### Campos de Datos
- **date**: Fecha del feriado (YYYY-MM-DD)
- **title**: Nombre del feriado
- **type**: Tipo de feriado (Civil, Religioso, etc.)
- **unavoidable**: Si es irrenunciable (boolean)



## 📝 Licencia

Este proyecto es de uso educativo y está disponible bajo licencia MIT.

## 👥 Contribuciones

Las contribuciones son bienvenidas. Para contribuir:

1. Fork el proyecto
2. Crear una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir un Pull Request

---

## 👨‍💻 Autor Original
**Roberto Escobar V.**

**Nota**: Este proyecto fue desarrollado con fines educativos para demostrar diferentes métodos de peticiones HTTP en JavaScript.