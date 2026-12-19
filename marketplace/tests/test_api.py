import json
import pytest
from django.urls import reverse
from marketplace.models import ServiceRequest, Worker


@pytest.mark.django_db
def test_healthz(client):
    res = client.get(reverse("healthz"))
    assert res.status_code == 200
    assert res.json() == {"status": "ok"}


@pytest.mark.django_db
def test_create_and_filter_worker(client):
    payload = {
        "name": "M3allem Test",
        "category": "Plumber",
        "neighborhood": "Ville Haute",
        "whatsapp": "212612345678",
        "experience": 5,
        "bio": "Reliable pipe and water heater repairs.",
    }
    res = client.post(
        reverse("workers_api"),
        data=json.dumps(payload),
        content_type="application/json",
    )
    assert res.status_code == 201
    assert res.json()["worker"]["verified"] is False

    list_res = client.get(reverse("workers_api") + "?category=Plumber&q=Test")
    assert list_res.status_code == 200
    assert len(list_res.json()["workers"]) == 1


@pytest.mark.django_db
def test_reject_invalid_moroccan_phone(client):
    payload = {
        "name": "Bad Phone",
        "category": "Plumber",
        "neighborhood": "Saknia",
        "whatsapp": "0612345678",
        "experience": 3,
        "bio": "Testing invalid phone rejection.",
    }
    res = client.post(
        reverse("workers_api"),
        data=json.dumps(payload),
        content_type="application/json",
    )
    assert res.status_code == 400
    assert "whatsapp" in res.json()["errors"]


@pytest.mark.django_db
def test_create_service_request_and_whatsapp_url(client):
    worker = Worker.objects.create(
        name="M3allem Karim",
        category="Carpenter",
        neighborhood="Maamora",
        whatsapp="212699887766",
        experience": 8,
        bio="Doors and MDF kitchens.",
    )
    payload = {
        "worker_id": worker.id,
        "client_name": "Youssef",
        "address": "Ville Haute",
        "problem": "Broken cabinet hinge",
    }
    res = client.post(
        reverse("requests_api"),
        data=json.dumps(payload),
        content_type="application/json",
    )
    assert res.status_code == 201
    assert ServiceRequest.objects.count() == 1
    assert res.json()["whatsapp_url"].startswith("https://wa.me/212699887766?text=")