from rest_framework import serializers
from .models import BusComplaint

# class BusComplaintSerializer(serializers.ModelSerializer):
#     class Meta:
#         model = BusComplaint
#         fields = ['bus_number', 'timings', 'date', 'complaint']

class BusComplaintSerializer(serializers.ModelSerializer):
    class Meta:
        model = BusComplaint
        fields = '__all__'
