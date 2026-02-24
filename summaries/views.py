from rest_framework import permissions, status, generics
from rest_framework.response import Response
from rest_framework.views import APIView
from django.shortcuts import get_object_or_404
from pdfs.models import PDFDocument, ExtractedContent
from .models import DocumentSummary
from .serializers import DocumentSummarySerializer, SummaryGenerateSerializer
from .hf import run_summarization


class GenerateSummaryView(APIView):
    def post(self, request):
        serializer = SummaryGenerateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        pdf_id = serializer.validated_data['pdf_id']
        pdf = get_object_or_404(PDFDocument, id=pdf_id, user=request.user)

        full_text = '\n'.join(ExtractedContent.objects.filter(pdf=pdf).order_by('page_number').values_list('text', flat=True))
        if not full_text:
            return Response({'detail': 'No extracted text found for this PDF'}, status=status.HTTP_400_BAD_REQUEST)

        original_length = len(full_text)
        result = run_summarization(full_text)

        doc_sum = DocumentSummary.objects.create(
            pdf=pdf,
            summary_text=result['summary_text'],
            model_name=result['model_name'],
            summary_length=len(result['summary_text'])
        )

        return Response({
            'summary': doc_sum.summary_text,
            'original_length': original_length,
            'summary_length': doc_sum.summary_length,
            'compression_ratio': round((doc_sum.summary_length / max(original_length, 1)), 4),
            'model_name': doc_sum.model_name
        }, status=status.HTTP_200_OK)


class SummaryListView(generics.ListAPIView):
    serializer_class = DocumentSummarySerializer

    def get_queryset(self):
        return DocumentSummary.objects.filter(pdf__user=self.request.user).select_related('pdf')



