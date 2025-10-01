from rest_framework import serializers
from .models import Property, PropertyImage

class PropertyImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = PropertyImage
        fields = ["id", "image", "caption"]

class PropertySerializer(serializers.ModelSerializer):
    images = PropertyImageSerializer(many=True, read_only=True)

    class Meta:
        model = Property
        fields = [
            "id","title","description","price","bedrooms","bathrooms","sqft",
            "property_type","listed_date","address","city","state","zipcode",
            "latitude","longitude","is_active","images"
        ]
