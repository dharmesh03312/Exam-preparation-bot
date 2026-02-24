import os
import time
from django.conf import settings
from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.parsers import MultiPartParser, FormParser
from .models import PDFDocument, ExtractedContent, ProcessingLog
from .serializers import PDFDocumentSerializer
from .utils import validate_pdf, extract_text_per_page


class PDFUploadView(generics.CreateAPIView):
    serializer_class = PDFDocumentSerializer
    parser_classes = [MultiPartParser, FormParser]

    def post(self, request, *args, **kwargs):
        file_obj = request.FILES.get('file')
        if not file_obj:
            return Response({'detail': 'No file provided'}, status=status.HTTP_400_BAD_REQUEST)
        try:
            validate_pdf(file_obj)
        except ValueError as e:
            return Response({'detail': str(e)}, status=status.HTTP_400_BAD_REQUEST)

        pdf = PDFDocument.objects.create(
            user=request.user,
            original_filename=file_obj.name,
            file=file_obj,
            size=file_obj.size,
            title=os.path.splitext(file_obj.name)[0],
        )
        log = ProcessingLog.objects.create(pdf=pdf, operation='extract_text', status='started')
        start = time.time()
        try:
            pages, duration_ms, page_count = extract_text_per_page(pdf.file.path)
            ExtractedContent.objects.bulk_create([
                ExtractedContent(pdf=pdf, page_number=p['page_number'], text=p['text']) for p in pages
            ])
            pdf.page_count = page_count
            pdf.processed = True
            pdf.save(update_fields=['page_count', 'processed'])
            log.status = 'success'
            log.duration_ms = int((time.time() - start) * 1000)
            log.save(update_fields=['status', 'duration_ms'])
        except Exception as e:
            log.status = 'failed'
            log.error = str(e)
            log.duration_ms = int((time.time() - start) * 1000)
            log.save(update_fields=['status', 'error', 'duration_ms'])
            return Response({'detail': 'Failed to process PDF', 'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

        return Response(PDFDocumentSerializer(pdf, context={'request': request}).data, status=status.HTTP_201_CREATED)


class PDFListView(generics.ListAPIView):
    serializer_class = PDFDocumentSerializer

    def get_queryset(self):
        return PDFDocument.objects.filter(user=self.request.user).order_by('-uploaded_at')


class PDFDeleteView(generics.DestroyAPIView):
    serializer_class = PDFDocumentSerializer

    def get_queryset(self):
        return PDFDocument.objects.filter(user=self.request.user)

