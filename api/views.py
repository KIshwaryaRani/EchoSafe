from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
import json

def api_status(request):
    """Simple API check to confirm Frontend-Backend Connection"""
    return JsonResponse({
        "status": "success",
        "message": "Connected to EchoSafe Django Backend successfully!",
        "version": "1.0.0"
    })

@csrf_exempt
def log_sos(request):
    """Backend endpoint to log emergency SOS alerts from frontend"""
    if request.method == 'POST':
        try:
            data = json.loads(request.body)
            situation = data.get('situation', 'No details provided')
            location = data.get('location', 'Location pending')
            
            # Here Django processes/logs the backend data
            print(f"[BACKEND LOG] Emergency Alert Received: {situation} | {location}")
            
            return JsonResponse({
                "status": "success",
                "received_situation": situation,
                "server_message": "SOS alert logged on Django server!"
            })
        except Exception as e:
            return JsonResponse({"status": "error", "message": str(e)}, status=400)
            
    return JsonResponse({"message": "Send a POST request to log emergency status."})