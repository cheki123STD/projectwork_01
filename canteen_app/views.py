# canteen_app/views.py
from django.shortcuts import render

def home(request):
    return render(request, 'canteen/home.html')

def main(request):
    return render(request, 'canteen/main.html')

def menu(request):
    return render(request, 'canteen/menu.html')

def service(request):
    return render(request, 'canteen/service.html')

def cancel(request):
    return render(request, 'canteen/cancel.html')

def about(request):
    return render(request, 'canteen/about.html')    

def reservation(request):
    return render(request, 'canteen/reservation.html')
    
def cancellation(request):
    return render(request, 'canteen/cancellation.html')

def contact(request):
    return render(request, 'canteen/contact.html')

def acknowledgement(request):
    return render(request, 'canteen/acknowledgement.html')

def checkin(request):
    return render(request, 'canteen/checkin.html')

def mack(request):
    return render(request, 'canteen/mack.html')




