from django.contrib import admin
from .models import Review, ServiceRequest, Worker


@admin.register(Worker)
class WorkerAdmin(admin.ModelAdmin):
    list_display = ("name", "category", "neighborhood", "whatsapp", "is_verified", "rating")
    list_filter = ("is_verified", "category", "neighborhood")
    search_fields = ("name", "whatsapp", "bio")
    list_editable = ("is_verified",)


@admin.register(ServiceRequest)
class ServiceRequestAdmin(admin.ModelAdmin):
    list_display = ("worker", "client_name", "address", "status", "created_at")
    list_filter = ("status", "created_at")
    search_fields = ("client_name", "address", "problem")
    list_editable = ("status",)


@admin.register(Review)
class ReviewAdmin(admin.ModelAdmin):
    list_display = ("worker", "author_name", "rating", "created_at")
    list_filter = ("rating",)