from django.contrib.auth.models import User
from rest_framework import status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework.serializers import ModelSerializer, CharField, ValidationError

class RegisterSerializer(ModelSerializer):
    password = CharField(write_only=True, min_length=6)

    class Meta:
        model = User
        fields = ["username","email","password"]

    def create(self, validated_data):
        if User.objects.filter(username=validated_data["username"]).exists():
            raise ValidationError("Username already taken")
        user = User.objects.create_user(
            username=validated_data["username"],
            email=validated_data.get("email",""),
            password=validated_data["password"],
        )
        return user

class UserSerializer(ModelSerializer):
    class Meta:
        model = User
        fields = ["id","username","email","first_name","last_name"]

class RegisterView(APIView):
    def post(self, request):
        s = RegisterSerializer(data=request.data)
        s.is_valid(raise_exception=True)
        user = s.save()
        return Response(UserSerializer(user).data, status=status.HTTP_201_CREATED)

class MeView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        return Response(UserSerializer(request.user).data)
