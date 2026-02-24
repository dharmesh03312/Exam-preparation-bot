from django.db import models
from django.conf import settings


class PDFDocument(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='pdfs')
    original_filename = models.CharField(max_length=255)
    file = models.FileField(upload_to='pdfs/')
    size = models.BigIntegerField(default=0)
    title = models.CharField(max_length=255, blank=True)
    page_count = models.IntegerField(default=0)
    processed = models.BooleanField(default=False)
    uploaded_at = models.DateTimeField(auto_now_add=True)

    def __str__(self) -> str:
        return f"{self.original_filename} ({self.user})"


class ExtractedContent(models.Model):
    pdf = models.ForeignKey(PDFDocument, on_delete=models.CASCADE, related_name='pages')
    page_number = models.IntegerField()
    text = models.TextField()

    class Meta:
        unique_together = ('pdf', 'page_number')
        ordering = ['page_number']


class ProcessingLog(models.Model):
    STATUS_CHOICES = (
        ('started', 'started'),
        ('success', 'success'),
        ('failed', 'failed'),
    )
    pdf = models.ForeignKey(PDFDocument, on_delete=models.CASCADE, related_name='processing_logs')
    operation = models.CharField(max_length=100)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES)
    error = models.TextField(blank=True)
    duration_ms = models.IntegerField(default=0)
    timestamp = models.DateTimeField(auto_now_add=True)

