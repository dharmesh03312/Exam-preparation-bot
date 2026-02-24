from django.contrib import admin
from .models import QASession

@admin.register(QASession)
class QASessionAdmin(admin.ModelAdmin):
    list_display = ('id', 'user', 'pdf', 'confidence', 'model_name', 'timestamp', 'is_helpful')



