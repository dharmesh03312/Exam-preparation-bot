from django.contrib import admin
from .models import DocumentSummary

@admin.register(DocumentSummary)
class DocumentSummaryAdmin(admin.ModelAdmin):
    list_display = ('id', 'pdf', 'model_name', 'summary_length', 'generated_at')



