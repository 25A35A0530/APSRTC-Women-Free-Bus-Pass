from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .models import User, OTP
import random
from django.utils import timezone

# User Registration View
from rest_framework.views import APIView
from rest_framework.response import Response
from .serializers import UserSerializer

class RegisterUser(APIView):
    def post(self, request):
        serializer = UserSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            return Response({"user_id": user.user_id})
        else:
            # Log serializer errors to identify what's wrong
            print(f"Serializer validation errors: {serializer.errors}")
            return Response(serializer.errors, status=400)

# Get user data by ID
# views.py
# views.py
from django.conf import settings
from rest_framework.views import APIView
from rest_framework.response import Response
from .models import User
from .serializers import UserSerializer

class GetPass(APIView):
    def get(self, request, user_id):
        user = User.objects.get(user_id=user_id)
        serializer = UserSerializer(user)
        
        # Modify the response to include the full image URL
        if user.photo:
            # Ensure the full URL for the photo
            user_photo_url = f"{settings.MEDIA_URL}{user.photo}"
            data = serializer.data
            data['photo'] = f"http://127.0.0.1:8000{user_photo_url}"  # Full URL for photo
            return Response(data)
        
        return Response(serializer.data)

# Send OTP
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.utils import timezone
import random
from .models import OTP
from .serializers import OTPSendSerializer, OTPVerifySerializer

@api_view(['POST'])
def send_otp(request):
    print("Request data:", request.data)  # Debugging
    serializer = OTPSendSerializer(data=request.data)
    if serializer.is_valid():
        phone = serializer.validated_data['phone']
        code = str(random.randint(100000, 999999))
        OTP.objects.create(
            phone_number=phone,
            code=code,
            expires_at=timezone.now() + timezone.timedelta(minutes=5)
        )
        print(f"Saved OTP: {code}")  # For testing
        return Response({"success": True, "code": code})  # For testing
    return Response(serializer.errors, status=400)


@api_view(['POST'])
def verify_otp(request):
    serializer = OTPVerifySerializer(data=request.data)
    if serializer.is_valid():
        phone = serializer.validated_data['phone']
        code = serializer.validated_data['code']

        otp = OTP.objects.filter(phone_number=phone, code=code).last()
        if otp and not otp.is_expired():
            otp.delete()
            return Response({"success": True})

        return Response({"success": False, "error": "Invalid or expired OTP"})

    return Response(serializer.errors, status=400)

# users/views.py
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from users.models import User

class CheckUserExists(APIView):
    permission_classes = [AllowAny]

    def get(self, request, user_id):
        exists = User.objects.filter(user_id=user_id).exists()
        return Response({"exists": exists})
