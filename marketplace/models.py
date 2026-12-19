from django.core.validators import MaxValueValidator, MinValueValidator, RegexValidator
from django.db import models

MOROCCAN_PHONE_VALIDATOR = RegexValidator(
    regex=r"^212[5-7]\d{8}$",
    message="WhatsApp number must be Moroccan E.164 format (e.g., 212612345678).",
)


class Worker(models.Model):
    CATEGORY_CHOICES = [
        ("Plumber", "Plumber"),
        ("Carpenter", "Carpenter"),
        ("Electrician", "Electrician"),
        ("Painter", "Painter"),
        ("AC & Appliances", "AC & Appliances"),
    ]

    NEIGHBORHOOD_CHOICES = [
        ("Ville Haute", "Ville Haute"),
        ("Maamora", "Maamora"),
        ("Saknia", "Saknia"),
        ("Mehdia", "Mehdia"),
        ("Bir Rami", "Bir Rami"),
    ]

    name = models.CharField(max_length=60)
    category = models.CharField(max_length=30, choices=CATEGORY_CHOICES)
    neighborhood = models.CharField(max_length=40, choices=NEIGHBORHOOD_CHOICES)
    whatsapp = models.CharField(max_length=12, validators=[MOROCCAN_PHONE_VALIDATOR])
    experience = models.PositiveSmallIntegerField(
        validators=[MinValueValidator(1), MaxValueValidator(50)]
    )
    bio = models.TextField(max_length=240)
    rating = models.DecimalField(max_digits=2, decimal_places=1, default=5.0)
    is_verified = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-is_verified", "-rating", "-created_at"]

    def __str__(self):
        return f"{self.name} ({self.category} - {self.neighborhood})"


class ServiceRequest(models.Model):
    STATUS_CHOICES = [
        ("PENDING", "Pending"),
        ("CONTACTED", "Contacted"),
        ("COMPLETED", "Completed"),
        ("CANCELLED", "Cancelled"),
    ]

    worker = models.ForeignKey(Worker, on_delete=models.CASCADE, related_name="requests")
    client_name = models.CharField(max_length=60)
    address = models.CharField(max_length=120)
    problem = models.TextField(max_length=300)
    status = models.CharField(max_length=15, choices=STATUS_CHOICES, default="PENDING")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"Request for {self.worker.name} by {self.client_name}"


class Review(models.Model):
    worker = models.ForeignKey(Worker, on_delete=models.CASCADE, related_name="reviews")
    author_name = models.CharField(max_length=60)
    rating = models.PositiveSmallIntegerField(
        validators=[MinValueValidator(1), MaxValueValidator(5)]
    )
    comment = models.TextField(max_length=300, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.rating}/5 for {self.worker.name}"