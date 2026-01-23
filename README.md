# ChatEnVivoDjango
Realicé un proyecto con channels y channels redis para hacer un chat en vivo, inclui daphne y asgi para hacerlo asíncrona
se requiere de un container corriendo redis para la llamada de channels redis y su conexión
el puerto para redis es 6379
la carpeta de chat contiene los archivos:
consumer.py (lógica para la conexion de channels)
chat.js (lógica para la inyección sql)
routing.py(ruta para el websocket)
views.py(unicamente para la vista de inicio y el room)

contiene ademas un archivo models.py que contiene:
Class Rooms
Class Messages
