from rest_framework import serializers
from .models import PDFDocument, ExtractedContent


class ExtractedContentSerializer(serializers.ModelSerializer):
    class Meta:
        model = ExtractedContent
        fields = ['page_number', 'text']


class PDFDocumentSerializer(serializers.ModelSerializer):
    pages = ExtractedContentSerializer(many=True, read_only=True)

    class Meta:
        model = PDFDocument
        fields = [
            'id', 'original_filename', 'file', 'size', 'title', 'page_count', 'processed', 'uploaded_at', 'pages'
        ]
        read_only_fields = ['id', 'uploaded_at', 'processed', 'page_count', 'size', 'title']

