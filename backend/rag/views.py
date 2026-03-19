from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .pipeline import rag_query, ingest_documents

class GenerateCampaignView(APIView):
    def post(self, request):
        prompt = request.data.get('prompt', '')
        if not prompt:
            return Response({'error': 'No prompt provided'}, status=400)
            
        from .pipeline import generate_campaign_prompt
        try:
            result = generate_campaign_prompt(prompt)
            return Response(result)
        except Exception as e:
            import traceback
            traceback.print_exc()
            return Response({'error': str(e)}, status=500)

class GenerateEmailView(APIView):
    """AI generates email content using RAG"""

    def post(self, request):
        prompt = request.data.get('prompt', '')
        task = request.data.get('task', 'generate_email')

        if not prompt:
            return Response(
                {'error': 'Prompt is required'},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            result = rag_query(prompt, task)
            return Response(result)
        except Exception as e:
            import traceback
            traceback.print_exc()
            return Response(
                {'error': str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )


class IngestKnowledgeView(APIView):
    """Add documents/templates to vector store"""

    def post(self, request):
        documents = request.data.get('documents', [])

        if not documents:
            return Response(
                {'error': 'Documents list is required'},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            count = ingest_documents(documents)
            return Response({
                'message': f'Successfully ingested {count} chunks',
                'chunks_created': count
            })
        except Exception as e:
            return Response(
                {'error': str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )
