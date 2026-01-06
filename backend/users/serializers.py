from rest_framework import serializers
from .models import User

class UserSerializer(serializers.ModelSerializer):
    photo = serializers.ImageField(required=False)  # Ensure photo is optional or use blank=True in model

    class Meta:
        model = User
        fields = '__all__'
        read_only_fields = ['user_id']  # Do not allow user_id to be manually set

class OTPSendSerializer(serializers.Serializer):
    phone = serializers.CharField(max_length=15)

class OTPVerifySerializer(serializers.Serializer):
    phone = serializers.CharField(max_length=15)
    code = serializers.CharField(max_length=6)
