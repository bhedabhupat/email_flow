from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import CampaignViewSet, RecipientViewSet

router = DefaultRouter()
router.register(r'campaigns', CampaignViewSet, basename='campaign')
router.register(r'recipients', RecipientViewSet, basename='recipient')

urlpatterns = [
    path('', include(router.urls)),
]
