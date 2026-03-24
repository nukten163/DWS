from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.db.models import Sum
from django.db.models.functions import TruncDate
from .models import WorkSession
from .serializers import WorkSessionSerializer

@api_view(['POST'])
def session_create(request):
    serializer = WorkSessionSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET'])
def get_stats(request):
    # Group by date and sum focus duration
    stats = WorkSession.objects.annotate(date=TruncDate('created_at')).values('date').annotate(
        total_focus_seconds=Sum('focus_duration_seconds')
    ).order_by('date')
    
    # Map to total_focus_minutes to match frontend expectations
    result = []
    for stat in stats:
        result.append({
            'date': stat['date'].isoformat() if stat['date'] else None,
            'total_focus_minutes': stat['total_focus_seconds'] // 60 if stat['total_focus_seconds'] else 0
        })
        
    return Response(result)
