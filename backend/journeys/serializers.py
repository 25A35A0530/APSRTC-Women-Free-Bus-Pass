from rest_framework import serializers
from .models import Journey

class JourneySerializer(serializers.ModelSerializer):
    class Meta:
        model = Journey
        fields = '__all__'

from rest_framework import serializers
from .models import TemporaryUser

class TemporaryUserSerializer(serializers.ModelSerializer):
    class Meta:
        model = TemporaryUser
        fields = ['full_name', 'age', 'phone_number']
