from rest_framework import serializers
from .models import Campaign, Recipient, CampaignDelivery

class RecipientSerializer(serializers.ModelSerializer):
    class Meta:
        model = Recipient
        fields = ['id', 'email', 'name', 'is_subscribed', 'created_at']
        read_only_fields = ['id', 'created_at']

class CampaignDeliverySerializer(serializers.ModelSerializer):
    recipient_email = serializers.CharField(source='recipient.email', read_only=True)
    recipient_name = serializers.CharField(source='recipient.name', read_only=True)

    class Meta:
        model = CampaignDelivery
        fields = ['id', 'recipient', 'recipient_email', 'recipient_name', 'status', 'error_message', 'sent_at']

class CampaignSerializer(serializers.ModelSerializer):
    class Meta:
        model = Campaign
        fields = ['id', 'subject', 'content', 'status', 'recipients', 'created_at', 'updated_at']
        read_only_fields = ['id', 'status', 'created_at', 'updated_at']
