from rest_framework import serializers
from .models import Route, Bus

class RouteSerializer(serializers.ModelSerializer):
    bus_numbers = serializers.ListField(
        child=serializers.CharField(),
        write_only=True
    )

    class Meta:
        model = Route
        fields = ('start_point', 'end_point', 'bus_numbers')

    def create(self, validated_data):
        bus_numbers = validated_data.pop('bus_numbers')

        route, _ = Route.objects.get_or_create(**validated_data)

        for bus_no in bus_numbers:
            Bus.objects.get_or_create(
                bus_number=bus_no,
                route=route
            )

        return route
