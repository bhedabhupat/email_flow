from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Campaign, Recipient, CampaignDelivery
from .serializers import CampaignSerializer, RecipientSerializer, CampaignDeliverySerializer

class RecipientViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAuthenticated]
    serializer_class = RecipientSerializer

    def get_queryset(self):
        return Recipient.objects.filter(user=self.request.user).order_by('-created_at')

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

class CampaignViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAuthenticated]
    serializer_class = CampaignSerializer

    def get_queryset(self):
        return Campaign.objects.filter(user=self.request.user).order_by('-created_at')

    def perform_create(self, serializer):
        serializer.save(user=self.request.user, status='draft')

    @action(detail=True, methods=['post'])
    def send(self, request, pk=None):
        campaign = self.get_object()
        recipient_ids = request.data.get('recipient_ids', [])
        
        if not recipient_ids:
            return Response({"error": "No recipients selected"}, status=400)
            
        # Attach recipients
        recipients = Recipient.objects.filter(id__in=recipient_ids, user=request.user)
        campaign.recipients.set(recipients)
        
        # Mark as sending
        campaign.status = 'sending'
        campaign.save()
        
        from .tasks import dispatch_campaign_task
        try:
            dispatch_campaign_task.delay(campaign.id)
        except Exception as e:
            print(f"Celery broker unavailable ({e}), falling back to synchronous execution.")
            dispatch_campaign_task(campaign.id)
        
        return Response({"message": "Campaign queued for sending", "status": campaign.status})

    @action(detail=False, methods=['get'])
    def stats(self, request):
        campaigns = Campaign.objects.filter(user=request.user)
        return Response({
            "total_campaigns": campaigns.count(),
            "sent_campaigns": campaigns.filter(status='sent').count(),
            "draft_campaigns": campaigns.filter(status='draft').count(),
            "sending_campaigns": campaigns.filter(status='sending').count(),
            "total_recipients": Recipient.objects.filter(user=request.user).count()
        })

    @action(detail=True, methods=['get'])
    def deliveries(self, request, pk=None):
        campaign = self.get_object()
        deliveries = campaign.deliveries.all()
        serializer = CampaignDeliverySerializer(deliveries, many=True)
        return Response(serializer.data)
