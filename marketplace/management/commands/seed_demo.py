from django.core.management.base import BaseCommand
from marketplace.models import Worker

DEMO_WORKERS = [
    {
        "name": "M3allem Rachid",
        "category": "Plumber",
        "neighborhood": "Ville Haute",
        "experience": 11,
        "rating": 4.9,
        "is_verified": True,
        "whatsapp": "212600000001",
        "bio": "Emergency pipe leaks, water heater installation, and full bathroom plumbing.",
    },
    {
        "name": "M3allem Khalid",
        "category": "Carpenter",
        "neighborhood": "Maamora",
        "experience": 14,
        "rating": 4.8,
        "is_verified": True,
        "whatsapp": "212600000002",
        "bio": "Custom MDF cabinets, wooden doors, kitchen fittings, and furniture repair.",
    },
    {
        "name": "M3allem Yassine",
        "category": "Electrician",
        "neighborhood": "Saknia",
        "experience": 7,
        "rating": 4.7,
        "is_verified": True,
        "whatsapp": "212600000003",
        "bio": "Circuit breakers, lighting installation, and home electrical troubleshooting.",
    },
    {
        "name": "M3allem Omar",
        "category": "AC & Appliances",
        "neighborhood": "Mehdia",
        "experience": 9,
        "rating": 4.8,
        "is_verified": True,
        "whatsapp": "212600000004",
        "bio": "AC maintenance, gas refill, washing machine and refrigerator repairs.",
    },
    {
        "name": "M3allem Brahim",
        "category": "Painter",
        "neighborhood": "Bir Rami",
        "experience": 10,
        "rating": 4.6,
        "is_verified": False,
        "whatsapp": "212600000005",
        "bio": "Interior & exterior painting, decorative finishes, and damp wall treatment.",
    },
]


class Command(BaseCommand):
    help = "Seed demo artisans into the database (idempotent)."

    def handle(self, *args, **options):
        created_count = 0
        for data in DEMO_WORKERS:
            _, created = Worker.objects.get_or_create(
                whatsapp=data["whatsapp"], defaults=data
            )
            if created:
                created_count += 1
        self.stdout.write(self.style.SUCCESS(f"Seeded {created_count} demo worker(s)."))


        