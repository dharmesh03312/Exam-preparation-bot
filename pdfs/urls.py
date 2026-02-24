from django.urls import path
from .views import PDFUploadView, PDFListView, PDFDeleteView

urlpatterns = [
    path('upload', PDFUploadView.as_view(), name='pdf-upload'),
    path('', PDFListView.as_view(), name='pdf-list'),
    path('<int:pk>/', PDFDeleteView.as_view(), name='pdf-delete'),
]

