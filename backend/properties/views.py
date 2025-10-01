from rest_framework import viewsets, permissions, filters
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Property, PropertyImage
from .serializers import PropertySerializer, PropertyImageSerializer

class PropertyViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Property.objects.filter(is_active=True).order_by("-listed_date")
    serializer_class = PropertySerializer
    permission_classes = [permissions.AllowAny]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = {
        "price": ["gte", "lte"],
        "bedrooms": ["gte", "lte"],
        "bathrooms": ["gte", "lte"],
        "property_type": ["exact"],
        "city": ["exact"],
        "state": ["exact"],
        "zipcode": ["exact"],
    }
    search_fields = ["title", "description", "address", "city", "state", "zipcode"]
    ordering_fields = ["price", "listed_date", "sqft"]

    def get_queryset(self):
        qs = super().get_queryset()
        # bounding box filter: ?bbox=minLng,minLat,maxLng,maxLat
        bbox = self.request.query_params.get("bbox")
        if bbox:
            try:
                min_lng, min_lat, max_lng, max_lat = map(float, bbox.split(","))
                qs = qs.filter(
                    latitude__gte=min_lat,
                    latitude__lte=max_lat,
                    longitude__gte=min_lng,
                    longitude__lte=max_lng,
                )
            except Exception:
                pass
        return qs

    @action(detail=True, methods=["get"])
    def images(self, request, pk=None):
        imgs = PropertyImage.objects.filter(property_id=pk)
        return Response(PropertyImageSerializer(imgs, many=True, context={"request": request}).data)
