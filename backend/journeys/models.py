from django.db import models
from users.models import User
from transport.models import Route
import uuid

class Journey(models.Model):
    # user = models.ForeignKey(User, on_delete=models.CASCADE)
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True, blank=True)
    route = models.ForeignKey(Route, on_delete=models.CASCADE)
    bus_number = models.CharField(max_length=20)
    via = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        user_id = self.user.user_id if self.user else "Temporary User"
        return f"{user_id} | {self.bus_number}"


class TemporaryUser(models.Model):
    temp_user_id = models.CharField(max_length=20, unique=True, editable=False)
    full_name = models.CharField(max_length=100)
    age = models.IntegerField(null=True, blank=True)
    phone_number = models.CharField(max_length=15)
    created_at = models.DateTimeField(auto_now_add=True)

    def save(self, *args, **kwargs):
        if not self.temp_user_id:
            self.temp_user_id = f"TEMP-{uuid.uuid4().hex[:6].upper()}"
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.temp_user_id} - {self.full_name}"
