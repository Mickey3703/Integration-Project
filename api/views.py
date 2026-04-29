# Create your views here.
from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .serializers import SubmissionSerializer

class SubmissionView(APIView):

    def post(self, request):
        serializer = SubmissionSerializer(data=request.data)

        if serializer.is_valid():
            return Response({
                "message": "Submission received successfully",
                "received": serializer.validated_data
            }, status=status.HTTP_200_OK)

        return Response({
            "message": "Validation failed",
            "errors": serializer.errors
        }, status=status.HTTP_400_BAD_REQUEST)
