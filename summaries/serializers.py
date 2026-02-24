from rest_framework import serializers
from .models import DocumentSummary


class DocumentSummarySerializer(serializers.ModelSerializer):
    class Meta:
        model = DocumentSummary
        fields = ['id', 'pdf', 'summary_text', 'model_name', 'summary_length', 'generated_at']
        read_only_fields = ['id', 'generated_at', 'summary_length']


class SummaryGenerateSerializer(serializers.Serializer):
    pdf_id = serializers.IntegerField()



