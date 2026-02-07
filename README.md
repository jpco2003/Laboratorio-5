# Eye-Tracking en Entornos Web  
**WebGazer.js + Heatmap.js**

## 1. Objetivo del ejercicio
Aplicar técnicas de eye-tracking en un entorno web para analizar el comportamiento visual de los usuarios, utilizando **WebGazer.js** para capturar coordenadas de la mirada y **Heatmap.js** para visualizar dichas fijaciones mediante un mapa de calor superpuesto a la interfaz.  
El objetivo es identificar zonas de atención, evaluar la jerarquía visual y apoyar decisiones de diseño centrado en el usuario.

---

## 2. Descripción de la página y objetivo del diseño
Se diseñó una **landing page de registro** con una estructura simple y clara que contiene:
- Un encabezado con título y logo.
- Un bloque de contenido principal (hero).
- Un botón de acción principal (**Call To Action – “Registrarse”**).

El diseño busca dirigir la atención del usuario hacia el CTA principal, minimizando distracciones y permitiendo evaluar si la jerarquía visual es efectiva.

---

## 3. Tarea definida para el usuario
**Tarea:**  
> *“Encuentra y haz clic en el botón ‘Registrarse’.”*

Durante la ejecución de esta tarea se registran las fijaciones visuales del usuario.

---

## 4. Implementación técnica

### 4.1 WebGazer.js
- Se integró WebGazer.js mediante CDN.
- Se solicitó permiso de cámara al usuario.
- Se realizó calibración visual usando la webcam.
- Se capturaron coordenadas `(x, y)` de la mirada durante **30–60 segundos**.

### 4.2 Fallback técnico
En caso de que WebGazer no entregara suficientes puntos (limitaciones del entorno o del navegador), se implementó un **fallback basado en el movimiento del cursor**, garantizando la generación del mapa de calor y la continuidad del experimento académico.

### 4.3 Heatmap.js
- Se utilizó Heatmap.js para generar un mapa de calor.
- El mapa se superpone directamente sobre la interfaz web.
- Los datos se procesan en tiempo real a partir de las coordenadas capturadas.

---

## 5. Evidencias de ejecución
Las evidencias se encuentran en la carpeta `/evidencias`:

- **01_calibracion.jpeg**  
  Muestra la calibración y detección facial de WebGazer.

- **02_captura.jpeg**  
  Evidencia de la captura de mirada durante la ejecución de la tarea (tiempo y puntos registrados).

- **03_heatmap.png**  
  Mapa de calor generado sobre la interfaz web.

Adicionalmente, se incluye el archivo **gaze_points.json** con los datos crudos de fijación visual.

---

## 6. Análisis del mapa de calor

### Zonas con mayor atención
- El bloque principal del **hero** concentra la mayor atención.
- El botón **“Registrarse”** presenta una alta densidad de fijaciones, indicando que fue identificado correctamente.

### Elementos con menor atención
- Las secciones secundarias como **Planes** y **FAQ** presentan menor concentración visual.
- Esto indica que el usuario priorizó la tarea solicitada sobre el contenido complementario.

### Jerarquía visual
La atención observada coincide con la jerarquía visual esperada, validando la efectividad del diseño para guiar al usuario hacia el CTA principal.

---

## 7. Relación con principios de usabilidad

- **Visibilidad del estado del sistema:**  
  El usuario puede identificar claramente el objetivo de la página y el estado de la interacción.

- **Reconocimiento antes que recuerdo:**  
  El CTA es visible y reconocible sin necesidad de recordar instrucciones adicionales.

- **Diseño minimalista:**  
  La interfaz evita elementos innecesarios y dirige la atención hacia la acción principal.

---

## 8. Propuestas de mejora basadas en eye-tracking

1. **Incrementar el contraste del CTA**  
   Aumentar ligeramente el tamaño o contraste del botón “Registrarse” para reforzar aún más su prioridad visual.

2. **Reducir peso visual de secciones secundarias**  
   Atenuar visualmente las secciones “Planes” y “FAQ” durante la primera carga para evitar distracciones iniciales.

---

## 9. Estructura del proyecto
# Laboratorio-5
