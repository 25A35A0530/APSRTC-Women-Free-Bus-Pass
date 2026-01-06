from django.urls import path
from .views import AssignBusRouteView, GetBusesByRoute

urlpatterns = [
    path('assign-bus-route/', AssignBusRouteView.as_view(), name='assign-bus-route'),
    path('buses-by-route/', GetBusesByRoute.as_view()),

]
