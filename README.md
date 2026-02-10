# ChatEnVivoDjango

Este proyecto es una aplicación de chat en tiempo real desarrollada con Django, diseñada para demostrar el uso de conexiones asíncronas mediante WebSockets. Utiliza **Django Channels** para manejar las conexiones en tiempo real y **Redis** como capa de canal (Channel Layer) para la distribución de mensajes.

## 🚀 Cómo funciona

El sistema se compone de tres partes principales:

1.  **Django (Backend HTTP)**: Maneja las vistas tradicionales, la autenticación de usuarios y la persistencia de datos (Salas y Mensajes) en la base de datos SQLite.
2.  **Django Channels (Backend WebSocket)**: Extiende Django para manejar protocolos asíncronos.
    *   `consumers.py`: Contiene la lógica para manejar las conexiones WebSocket (conectar, desconectar, recibir y enviar mensajes).
    *   `routing.py`: Define las rutas URL específicas para los WebSockets (`ws/`).
3.  **Redis**: Actúa como un gestor de colas y mensajería. Permite que diferentes instancias del consumidor se comuniquen entre sí, retransmitiendo los mensajes a todos los usuarios conectados a una sala específica.
4.  **Frontend**: Utiliza JavaScript (`chat.js`) para abrir la conexión WebSocket con el servidor y actualizar el DOM dinámicamente cuando llegan nuevos mensajes, sin recargar la página.

## 📋 Requisitos previos

*   Python 3.12 o superior
*   Docker y Docker Compose (para ejecutar Redis)

## 🛠️ Instalación y Configuración

Sigue estos pasos para ejecutar el proyecto en tu entorno local:

1.  **Configurar el entorno virtual**:
    ```bash
    python -m venv .venv
    source .venv/bin/activate  # En Windows: .venv\Scripts\activate
    ```

2.  **Instalar dependencias**:
    ```bash
    pip install -r requirements.txt
    ```

3.  **Iniciar Redis**:
    El proyecto requiere una instancia de Redis ejecutándose para gestionar los canales. Usa Docker Compose para levantar el servicio configurado (incluye contraseña):
    ```bash
    docker compose up -d
    ```

4.  **Aplicar migraciones**:
    Crea las tablas necesarias en la base de datos (SQLite por defecto):
    ```bash
    python manage.py migrate
    ```

5.  **Crear un superusuario (Opcional pero recomendado)**:
    Para poder iniciar sesión y acceder al chat:
    ```bash
    python manage.py createsuperuser
    ```

## ▶️ Ejecución

Una vez configurado, inicia el servidor de desarrollo:

```bash
python manage.py runserver
```

Abre tu navegador en `http://127.0.0.1:8000`. Deberás iniciar sesión para acceder a las salas de chat.

## 📂 Estructura del Proyecto

*   `chat/`: Aplicación principal.
    *   `consumers.py`: Lógica de WebSockets.
    *   `routing.py`: Rutas de WebSockets.
    *   `views.py`: Vistas HTTP estándar (Login, Home, Room).
    *   `models.py`: Modelos de datos (Room, Message).
*   `chatdjango/`: Configuración del proyecto.
    *   `asgi.py`: Punto de entrada para el servidor asíncrono.
    *   `settings.py`: Configuración general (incluyendo conexión a Redis).
*   `static/js/chat.js`: Cliente WebSocket en JavaScript.
*   `compose.yaml`: Configuración de Docker para Redis.