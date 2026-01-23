from django.shortcuts import render
from .models import Room
from django.contrib.auth.decorators import login_required
from django.http import HttpResponseForbidden
# Create your views here.

def home(request):
    rooms = Room.objects.all()
    return render(request,'chat/home.html',{'rooms':rooms})

@login_required
def room(request, room_id):
    try:
        #RECUERDA QUE rooms_joined ESTA DECLARADO EN MODELS.PY EN models.ManyToManyField(User,related_name='rooms_joined', blank=True)
        room = request.user.rooms_joined.get(id=room_id)
    except Room.DoesNotExist:
        message_error = "No tienes permiso para entrar en el canal"
        return render(request,"chat/home.html",{'message_error':message_error, 'rooms':Room.objects.all()})
    return render(request,'chat/room.html',{'room':room})
