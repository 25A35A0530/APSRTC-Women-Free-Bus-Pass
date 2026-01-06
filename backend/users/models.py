import uuid
from django.db import models
from django.utils import timezone


class User(models.Model):
    user_id = models.CharField(max_length=20, unique=True, editable=False)

    full_name = models.CharField(max_length=100)
    age = models.IntegerField(null=True, blank=True)
    gender = models.CharField(max_length=10, null=True, blank=True)
    state = models.CharField(max_length=5, null=True, blank=True)

    address = models.TextField()

    guardian_name = models.CharField(max_length=100)
    relation = models.CharField(max_length=50)

    user_phone = models.CharField(max_length=15)
    parent_phone = models.CharField(max_length=15)

    photo = models.ImageField(upload_to='users/', null=True, blank=True)

    created_at = models.DateTimeField(auto_now_add=True)

    def save(self, *args, **kwargs):
        if not self.user_id:
            self.user_id = f"APSRTC-{uuid.uuid4().hex[:8].upper()}"
        super().save(*args, **kwargs)


class OTP(models.Model):
    phone_number = models.CharField(max_length=15)
    code = models.CharField(max_length=6)
    created_at = models.DateTimeField(auto_now_add=True)
    expires_at = models.DateTimeField()

    def is_expired(self):
        return timezone.now() > self.expires_at

    def __str__(self):
        return f"{self.phone_number} - {self.code}"
