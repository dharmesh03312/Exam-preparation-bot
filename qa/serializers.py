from rest_framework import serializers
from .models import QASession


class QASessionSerializer(serializers.ModelSerializer):
    class Meta:
        model = QASession
        fields = [
            'id', 'user', 'pdf', 'question', 'answer', 'confidence', 'model_name', 'response_time_ms', 'timestamp', 'is_helpful'
        ]
        read_only_fields = ['id', 'user', 'answer', 'confidence', 'model_name', 'response_time_ms', 'timestamp']


class AskSerializer(serializers.Serializer):
    pdf_id = serializers.IntegerField()
    question = serializers.CharField()


class FeedbackSerializer(serializers.Serializer):
    is_helpful = serializers.BooleanField()

