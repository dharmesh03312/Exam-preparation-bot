from django.urls import path
from .views import AskQuestionView, QAHistoryView, QAFeedbackView

urlpatterns = [
    path('ask', AskQuestionView.as_view(), name='qa-ask'),
    path('history', QAHistoryView.as_view(), name='qa-history'),
    path('<int:pk>/feedback', QAFeedbackView.as_view(), name='qa-feedback'),
]
