from rest_framework import permissions, status, generics
from rest_framework.response import Response
from rest_framework.views import APIView
from django.shortcuts import get_object_or_404
from pdfs.models import PDFDocument, ExtractedContent
from .models import QASession
from .serializers import AskSerializer, QASessionSerializer, FeedbackSerializer
from .hf import run_rag_qa as run_qa


class AskQuestionView(APIView):
    def post(self, request):
        serializer = AskSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        pdf_id = serializer.validated_data['pdf_id']
        question = serializer.validated_data['question']

        pdf = get_object_or_404(PDFDocument, id=pdf_id, user=request.user)
        # Concatenate context (could be improved with chunking)
        full_text = '\n'.join(ExtractedContent.objects.filter(pdf=pdf).order_by('page_number').values_list('text', flat=True))
        if not full_text:
            return Response({'detail': 'No extracted text found for this PDF'}, status=status.HTTP_400_BAD_REQUEST)

        result = run_qa(question, full_text)  # limit context length to avoid OOM

        session = QASession.objects.create(
            user=request.user,
            pdf=pdf,
            question=question,
            answer=result['answer'],
            confidence=result['score'],
            model_name= result.get('model_name', 'unknown'),
            response_time_ms=result['response_time_ms'],
        )
        return Response({
            'session_id': session.id,
            'question': question,
            'answer': session.answer,
            'confidence': session.confidence,
            'model_name': session.model_name,
            'response_time_ms': session.response_time_ms,
        }, status=status.HTTP_200_OK)


class QAHistoryView(generics.ListAPIView):
    serializer_class = QASessionSerializer

    def get_queryset(self):
        return QASession.objects.filter(user=self.request.user).select_related('pdf')


class QAFeedbackView(APIView):
    def post(self, request, pk):
        session = get_object_or_404(QASession, pk=pk, user=request.user)
        serializer = FeedbackSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        session.is_helpful = serializer.validated_data['is_helpful']
        session.save(update_fields=['is_helpful'])
        return Response({'detail': 'Feedback recorded'})
