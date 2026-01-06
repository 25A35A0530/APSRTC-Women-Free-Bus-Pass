from rest_framework import generics
from .models import BusComplaint
from .serializers import BusComplaintSerializer

class BusComplaintCreateView(generics.CreateAPIView):
    queryset = BusComplaint.objects.all()
    serializer_class = BusComplaintSerializer
