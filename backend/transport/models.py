from django.db import models

class Route(models.Model):
    start_point = models.CharField(max_length=100)
    end_point = models.CharField(max_length=100)

    class Meta:
        unique_together = ('start_point', 'end_point')

    def __str__(self):
        return f"{self.start_point} → {self.end_point}"


class Bus(models.Model):
    bus_number = models.CharField(max_length=20)
    route = models.ForeignKey(
        Route,
        on_delete=models.CASCADE,
        related_name='buses'
    )

    def __str__(self):
        return self.bus_number
