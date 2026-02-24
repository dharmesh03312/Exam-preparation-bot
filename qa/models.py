from django.db import models
from django.conf import settings
from pdfs.models import PDFDocument


class QASession(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='qa_sessions')
    pdf = models.ForeignKey(PDFDocument, on_delete=models.CASCADE, related_name='qa_sessions')
    question = models.TextField()
    answer = models.TextField()
    confidence = models.FloatField(default=0.0)
    model_name = models.CharField(max_length=200)
    response_time_ms = models.IntegerField(default=0)
    timestamp = models.DateTimeField(auto_now_add=True)
    is_helpful = models.BooleanField(null=True)

    class Meta:
        ordering = ['-timestamp']

