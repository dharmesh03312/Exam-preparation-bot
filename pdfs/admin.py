from django.contrib import admin
from .models import PDFDocument, ExtractedContent, ProcessingLog

@admin.register(PDFDocument)
class PDFDocumentAdmin(admin.ModelAdmin):
    list_display = ('id', 'original_filename', 'user', 'page_count', 'processed', 'uploaded_at')
    list_filter = ('processed', 'uploaded_at')

@admin.register(ExtractedContent)
class ExtractedContentAdmin(admin.ModelAdmin):
    list_display = ('pdf', 'page_number')

@admin.register(ProcessingLog)
class ProcessingLogAdmin(admin.ModelAdmin):
    list_display = ('pdf', 'operation', 'status', 'duration_ms', 'timestamp')



