# CV-de-Alto-Impacto
Un formulario dinámico donde el usuario ingresa sus intereses y experiencia. La IA debe procesar esta información para redactar un perfil profesional optimizado y generar un CV descargable

🚀 Generador de CV Inteligente (Full-Stack con IA)

Aplicación web full-stack que permite generar un currículum vitae (CV) de alto impacto a partir de un formulario dinámico. El sistema procesa la información ingresada por el usuario y genera automáticamente un perfil profesional optimizado junto con palabras clave relevantes.

---

## Descripción del Proyecto

Este proyecto fue desarrollado como una solución moderna para facilitar la creación de CVs profesionales de forma rápida, estructurada y optimizada.

El usuario ingresa sus datos personales, experiencia, habilidades e intereses en un formulario interactivo. Estos datos son enviados a un backend desarrollado en FastAPI, donde se procesan y se genera automáticamente:

- Un perfil profesional redactado
- Palabras clave relevantes (keywords)
- Un título profesional sugerido

La aplicación demuestra una arquitectura full-stack funcional, integrando frontend y backend mediante una API REST.

---

## Funcionalidades Implementadas

- Formulario dinámico para ingresar información del CV
-  Conexión en tiempo real entre Angular y FastAPI
-  API REST para procesamiento de datos
-  Generación automática de:
  - Perfil profesional optimizado
  - Palabras clave relevantes
  - Título profesional sugerido
-  Vista previa del contenido generado
- Arquitectura preparada para integrar IA (OpenAI / Gemini)

---

## ¿Qué puede hacer el usuario?

Dentro de la aplicación, el usuario podrá:

- Ingresar su información personal (nombre, correo, teléfono, ciudad)
- Detallar su experiencia laboral
- Registrar su educación
- Añadir habilidades técnicas y blandas
- Indicar idiomas, certificaciones, proyectos e intereses
- Generar automáticamente un perfil profesional optimizado
- Visualizar en pantalla su CV generado de forma estructurada

---

##  Arquitectura del Proyecto

El proyecto está dividido en dos partes principales:

### Frontend (Angular)

Encargado de:
- Mostrar el formulario interactivo
- Capturar los datos del usuario
- Enviar la información al backend
- Mostrar la respuesta generada (preview del CV)

Estructura principal:

frontend/
├── src/app/
│   ├── core/services/      # Servicios HTTP
│   ├── features/cv-builder/ # Formulario y vista previa
│   ├── app.component.ts
│   └── app.config.ts

---

### Backend (FastAPI)

Encargado de:
- Recibir los datos del formulario
- Validar la información con Pydantic
- Procesar los datos
- Generar contenido optimizado del CV
- Retornar la respuesta al frontend

Estructura principal:

backend/
├── app/
│   ├── routes/      # Endpoints API
│   ├── services/    # Lógica de generación
│   ├── schemas/     # Modelos de datos
│   └── main.py

---

## Endpoint Principal

### Generar CV

POST /api/cv/generate

---

## Instalación y Ejecución

### 🔹 Backend

cd backend  
python -m venv venv  
venv\\Scripts\\activate  
pip install -r requirements.txt  
uvicorn app.main:app --reload  

---

### Frontend

cd frontend  
npm install  
ng serve  

Abrir en el navegador: http://localhost:4200

---

## Tecnologías Utilizadas

### Frontend
- Angular
- TypeScript
- RxJS

### Backend
- FastAPI
- Python
- Pydantic
- Uvicorn

---

## Autora

Proyecto desarrollado por:

Ysamar Balcazar Rios

---

## 📄 Licencia

Este proyecto es de uso académico y demostrativo.
