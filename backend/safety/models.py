from django.db import models

# class BusComplaint(models.Model):
#     bus_number = models.CharField(max_length=20)
#     timings = models.CharField(max_length=50)
#     date = models.DateField()
#     complaint = models.TextField()
#     created_at = models.DateTimeField(auto_now_add=True)

#     def __str__(self):
#         return f"{self.bus_number} - {self.date}"

class BusComplaint(models.Model):
    bus_number = models.CharField(max_length=20)
    travel_date = models.DateField()
    travel_time = models.CharField(max_length=10)
    boarding_point = models.CharField(max_length=100)
    destination_point = models.CharField(max_length=100)
    complaint_about = models.CharField(max_length=50)
    subject = models.CharField(max_length=200)
    description = models.TextField()
    attachment = models.FileField(upload_to='complaints/', blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.bus_number} - {self.travel_date}"