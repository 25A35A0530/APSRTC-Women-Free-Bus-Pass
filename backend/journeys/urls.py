from django.urls import path
from .views import GenerateJourneyView,FetchViaRoute,TempRegisterTemporaryUser,TempGenerateJourneyView

urlpatterns = [
    path('generate/', GenerateJourneyView.as_view()),
    path('fetch-via/', FetchViaRoute.as_view()),
    path('temp-register/', TempRegisterTemporaryUser.as_view(), name='temp-register'),
    path('temp-generate/', TempGenerateJourneyView.as_view(), name='temp-generate'),
]
# from django.urls import path
# from .views import (
#     GenerateJourneyView,
#     TempGenerateJourneyView,
#     FetchViaRoute,
#     TempRegisterTemporaryUser,
# )

# urlpatterns = [
#     # Normal user journey
#     path('generate/', GenerateJourneyView.as_view(), name='generate-journey'),

#     # Temporary user registration & journey
#     path('temp-register/', TempRegisterTemporaryUser.as_view(), name='temp-register'),
#     path('temp-generate/', TempGenerateJourneyView.as_view(), name='temp-generate'),

#     # Fetch routes
#     path('fetch-via/', FetchViaRoute.as_view(), name='fetch-via'),
# ]
