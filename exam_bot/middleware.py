import traceback
from django.http import JsonResponse

class ApiExceptionMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        try:
            return self.get_response(request)
        except Exception as exc:
            return JsonResponse({
                'detail': str(exc),
                'type': exc.__class__.__name__,
                'trace': traceback.format_exc(),
            }, status=500)

