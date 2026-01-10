# 📊 Calculadora de Costos de Facebook Ads

Una herramienta web interactiva que permite estimar el retorno de inversión (ROI), ROAS y métricas empresariales clave para campañas publicitarias en Facebook.

## 🎯 Descripción

La **Calculadora de Costos de Facebook Ads** es una aplicación de una sola página (SPA) que analiza la viabilidad económica de campañas publicitarias mediante un modelo completo de conversión y generación de ingresos. Perfecto para agencias digitales, emprendedores y especialistas en marketing que necesitan justificar inversiones publicitarias con datos concretos.

## ✨ Características

### Inputs (Parámetros de Entrada)
- **Gasto en publicidad en Facebook**: Presupuesto total invertido
- **Coste Por Clic (CPC)**: Costo promedio por click en los anuncios
- **Tasa de conversión de liderato**: Porcentaje de sesiones que generan leads
- **Porcentaje de leads calificados**: Qué porcentaje de leads reúnen criterios de venta
- **Tasa de completación de secuencias**: Efectividad del follow-up automatizado
- **Tasa de aceptación de upsell**: Porcentaje de clientes que aceptan productos adicionales
- **Ingresos promedio por venta**: Precio medio de tu producto/servicio
- **Coste del producto (COGS)**: Costo de producción/entrega
- **Honorarios de agencia/gestión**: Costos operacionales

### Métricas Calculadas

#### Métricas de Leads
- **Total de sesiones**: Visitantes atraídos por los anuncios
- **Consultas en bruto**: Leads totales generados
- **Coste por consulta (CPL)**: Costo promedio por lead

#### Métricas de Conversión
- **Leads cualificados/mes**: Leads con potencial de compra
- **Completaciones de secuencias**: Prospectos que completaron el follow-up
- **Ventas totales/mes**: Número de transacciones

#### Métricas Empresariales
- **Ingresos brutos/mes**: Ingreso total sin descontar gastos
- **Coste por adquisición (CPA)**: Costo promedio para cerrar una venta
- **Beneficio bruto por venta**: Margen de ganancia por transacción
- **Beneficio bruto/mes**: Ganancia neta después de todos los costos
- **ROAS (Return on Ad Spend)**: Retorno directo de la inversión publicitaria
- **ROI Neto (Verdadero)**: Retorno considerando todos los costos operacionales

## 🏗️ Estructura del Proyecto

```
fb-ads-calculator/
├── index.html.html    # Estructura HTML de la calculadora
├── script.js          # Lógica de cálculos dinámicos
├── style.css          # Estilos modernos (tema oscuro)
└── README.md          # Este archivo
```

### Archivos Principales

**index.html.html**
- Interfaz dividida en dos columnas
- Columna izquierda: campos de entrada con validación
- Columna derecha: resultados en tiempo real
- Tema oscuro profesional con colores neutros y acentos azules

**script.js**
- Evento listener en todos los inputs para actualización en tiempo real
- Modelo matemático de conversión de clientes
- Cálculos de ROI, ROAS, CPA y margen de ganancia
- Formateo de números con símbolos de moneda

**style.css**
- Grid responsive (2 columnas)
- Variables CSS para temas
- Paleta de colores: `#0f1113` (bg), `#151719` (cards), `#7c72ff` (accent)
- Tipografía monoespaciada para datos numéricos

## 🚀 Cómo Usar

1. Abre `index.html.html` en tu navegador
2. Rellena los parámetros de tu campaña en la columna izquierda
3. Los cálculos se actualizan automáticamente
4. Analiza las métricas en la columna derecha
5. Ajusta los inputs para simular diferentes escenarios

## 💡 Modelo de Cálculo

El algoritmo sigue este flujo:

```
Spend / CPC = Sesiones
Sesiones × Conv% = Leads
Leads × Qual% = Leads Cualificados
Leads Cualificados × Seq% = Secuencias Completadas
Secuencias × (1 + Upsell%) = Ventas Totales

Ventas × AvgRev = Ingresos Brutos
ROAS = Ingresos Brutos / Spend
CPA = Spend / Ventas
ROI = (Ingresos Brutos - Total Invertido) / Total Invertido × 100
```

## 🎨 Personalización

### Cambiar Colores
Edita las variables CSS en `style.css`:
```css
:root {
    --bg: #0f1113;           /* Color de fondo */
    --card-bg: #151719;      /* Fondo de tarjetas */
    --accent-blue: #7c72ff;  /* Color de acentos */
}
```

### Agregar Nuevas Métricas
1. Añade un input en el HTML con un `id` único
2. Captura el valor en `script.js` con `document.getElementById()`
3. Implementa la lógica de cálculo
4. Renderiza el resultado en el elemento correspondiente

## 📱 Responsive

El diseño utiliza CSS Grid y se adapta a diferentes tamaños de pantalla. Para pantallas pequeñas, modifica en `style.css`:

```css
.calculator-grid {
    grid-template-columns: 1fr; /* Una columna en mobile */
}
```

## 🔧 Requisitos

- Navegador moderno (Chrome, Firefox, Safari, Edge)
- No requiere instalación de dependencias
- No requiere servidor backend

## 📝 Notas Técnicas

- **JavaScript Vanilla**: Sin frameworks externos
- **DOM directo**: Manipulación eficiente del DOM
- **Real-time updates**: Evento `input` en lugar de `change`
- **Formato de números**: `toLocaleString()` para separadores de miles


**Creado**: 2026 | **Lenguaje**: HTML5, CSS3, JavaScript (Vanilla)
