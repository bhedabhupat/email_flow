from celery import shared_task
from django.core.mail import send_mail
from django.conf import settings
from .models import Campaign, CampaignDelivery

@shared_task
def send_single_email_task(delivery_id):
    try:
        delivery = CampaignDelivery.objects.select_related('campaign', 'recipient').get(id=delivery_id)
        campaign = delivery.campaign
        recipient = delivery.recipient

        # Extremely basic personalization templating
        personalized_content = campaign.content.replace('{{name}}', recipient.name or 'friend')
        personalized_content = personalized_content.replace('{{email}}', recipient.email)
        
        personalized_subject = campaign.subject.replace('{{name}}', recipient.name or 'friend')
        personalized_subject = personalized_subject.replace('{{email}}', recipient.email)
        
        send_mail(
            subject=personalized_subject,
            message=f"Please view this email in an HTML compatible client.\n\n{personalized_content}",
            from_email=settings.EMAIL_HOST_USER,
            recipient_list=[recipient.email],
            html_message=personalized_content,
            fail_silently=False,
        )
        
        delivery.status = 'sent'
        delivery.save()
    except Exception as e:
        delivery.status = 'failed'
        delivery.error_message = str(e)
        delivery.save()

@shared_task
def dispatch_campaign_task(campaign_id):
    try:
        campaign = Campaign.objects.prefetch_related('recipients').get(id=campaign_id)
        recipients = campaign.recipients.filter(is_subscribed=True)
        
        deliveries = []
        for recipient in recipients:
            deliveries.append(
                CampaignDelivery(campaign=campaign, recipient=recipient, status='pending')
            )
            
        # Bulk create for efficiency
        created_deliveries = CampaignDelivery.objects.bulk_create(deliveries)
        
        # Fan-out to worker pool
        for delivery in created_deliveries:
            send_single_email_task.delay(delivery.id)
            
        # Success!
        campaign.status = 'sent'
        campaign.save()
        
    except Campaign.DoesNotExist:
        pass
    except Exception as e:
        print(f"Celery Exception sending campaign {campaign_id}: {e}")
        # Mark as failed if SMTP authentication dies
        try:
            c = Campaign.objects.get(id=campaign_id)
            c.status = 'failed'
            c.save()
        except:
            pass
