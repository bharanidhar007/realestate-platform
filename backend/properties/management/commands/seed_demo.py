from django.core.management.base import BaseCommand
from properties.models import Property, PropertyImage
from django.core.files.base import ContentFile
import random

CITIES = [
    ("San Francisco", "CA", "94103", 37.7749, -122.4194),
    ("New York", "NY", "10001", 40.7128, -74.0060),
    ("Austin", "TX", "73301", 30.2672, -97.7431),
    ("Seattle", "WA", "98101", 47.6062, -122.3321),
]

class Command(BaseCommand):
    help = "Seed demo properties"

    def handle(self, *args, **options):
        Property.objects.all().delete()

        for i in range(25):
            city, state, zipcode, lat, lng = random.choice(CITIES)
            p = Property.objects.create(
                title=f"Beautiful Home #{i+1}",
                description="A lovely property in a great neighborhood.",
                price=random.randint(200000, 1200000),
                bedrooms=random.randint(1, 5),
                bathrooms=random.choice([1.0, 1.5, 2.0, 2.5, 3.0]),
                sqft=random.randint(600, 3500),
                property_type=random.choice(["house","apartment","condo","townhouse"]),
                address=f"{100+i} Main St",
                city=city,
                state=state,
                zipcode=zipcode,
                latitude=lat + random.uniform(-0.05, 0.05),
                longitude=lng + random.uniform(-0.05, 0.05),
            )
            # Add a placeholder image
            img_content = ContentFile(b"fake image bytes", name=f"demo{i}.jpg")
            PropertyImage.objects.create(property=p, image=img_content, caption="Front view")
        self.stdout.write(self.style.SUCCESS("Seeded 25 properties."))
