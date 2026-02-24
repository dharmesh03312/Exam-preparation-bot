from django.urls import path
from .views import GenerateSummaryView, SummaryListView

urlpatterns = [
    path('generate', GenerateSummaryView.as_view(), name='summary-generate'),
    path('', SummaryListView.as_view(), name='summary-list'),
]



