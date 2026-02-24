from django.db import models
from django.conf import settings
from pdfs.models import PDFDocument


class DocumentSummary(models.Model):
    pdf = models.ForeignKey(PDFDocument, on_delete=models.CASCADE, related_name='summaries')
    summary_text = models.TextField()
    model_name = models.CharField(max_length=200)
    summary_length = models.IntegerField(default=0)
    generated_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-generated_at']



