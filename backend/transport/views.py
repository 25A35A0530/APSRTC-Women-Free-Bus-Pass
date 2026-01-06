from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import AllowAny
from .serializers import RouteSerializer

class AssignBusRouteView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        print(" assign-bus-route HIT")
        print("DATA:", request.data)

        serializer = RouteSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(
                {"message": "Buses assigned successfully"},
                status=status.HTTP_201_CREATED
            )

        print("ERRORS:", serializer.errors)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from .models import Route

class GetBusesByRoute(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        start = request.GET.get('start_point')
        end = request.GET.get('end_point')

        try:
            route = Route.objects.get(
                start_point__iexact=start,
                end_point__iexact=end
            )
            buses = [b.bus_number for b in route.buses.all()]
            return Response({"bus_numbers": buses})
        except Route.DoesNotExist:
            return Response({"bus_numbers": []})
