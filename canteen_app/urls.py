# canteen_app/urls.py
from django.urls import path
from . import views

urlpatterns = [
    path('', views.home, name='home'),       # login page
    path('main/', views.main, name='main'), 
    path('menu/', views.menu, name='menu'),
    path('service/', views.service, name='service'),
    path('cancel/', views.cancel, name='cancel'),
    path('about/', views.about, name='about'),
    path('reservation/', views.reservation, name='reservation'),
    path('cancellation/', views.cancellation, name='cancellation'),
    path('contact/', views.contact, name='contact'),
    path('acknowledgement/', views.acknowledgement, name='acknowledgement'),
    path('checkin/', views.checkin, name='checkin'),
    path('mack/', views.mack, name='mack'),
    

]



