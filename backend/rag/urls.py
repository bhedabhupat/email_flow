from django.urls import path
from .views import GenerateEmailView, IngestKnowledgeView, GenerateCampaignView

urlpatterns = [
    path('generate/', GenerateEmailView.as_view(), name='rag_generate'),
    path('ingest/', IngestKnowledgeView.as_view(), name='rag_ingest'),
    path('generate-campaign/', GenerateCampaignView.as_view(), name='rag_generate_campaign'),
]
