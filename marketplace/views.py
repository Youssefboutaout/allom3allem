import json
from urllib.parse import quote

from django.core.exceptions import ValidationError
from django.db import connection
from django.db.models import Q
from django.http import JsonResponse
from django.shortcuts import get_object_or_404, render
from django.views.decorators.csrf import ensure_csrf_cookie
from django.views.decorators.http import require_GET, require_http_methods

from .models import ServiceRequest, Worker


def _serialize_worker(w: Worker) -> dict:
    return {
        "id": w.id,
        "name": w.name,
        "category": w.category,
        "neighborhood": w.neighborhood,
        "experience": w.experience,
        "rating": float(w.rating),
        "verified": w.is_verified,
        "whatsapp": w.whatsapp,
        "bio": w.bio,
    }


def _serialize_request(r: ServiceRequest) -> dict:
    return {
        "id": r.id,
        "workerName": r.worker.name,
        "category": r.worker.category,
        "clientName": r.client_name,
        "address": r.address,
        "problem": r.problem,
        "status": r.status,
        "date": r.created_at.strftime("%Y-%m-%d"),
    }


@ensure_csrf_cookie
@require_GET
def home(request):
    return render(request, "index.html")


@require_GET
def healthz(request):
    with connection.cursor() as cursor:
        cursor.execute("SELECT 1")
    return JsonResponse({"status": "ok"})


@require_http_methods(["GET", "POST"])
def workers_api(request):
    if request.method == "GET":
        qs = Worker.objects.all()
        q = request.GET.get("q", "").strip()
        category = request.GET.get("category", "all").strip()
        neighborhood = request.GET.get("neighborhood", "all").strip()

        if category and category != "all":
            qs = qs.filter(category=category)
        if neighborhood and neighborhood != "all":
            qs = qs.filter(neighborhood=neighborhood)
        if q:
            qs = qs.filter(
                Q(name__icontains=q)
                | Q(category__icontains=q)
                | Q(neighborhood__icontains=q)
                | Q(bio__icontains=q)
            )
        return JsonResponse({"workers": [_serialize_worker(w) for w in qs]})

    try:
        payload = json.loads(request.body.decode("utf-8"))
    except (ValueError, UnicodeDecodeError):
        return JsonResponse({"error": "Invalid JSON payload."}, status=400)

    if str(payload.get("website", "")).strip():
        return JsonResponse({"error": "Invalid submission."}, status=400)

    worker = Worker(
        name=str(payload.get("name", "")).strip(),
        category=str(payload.get("category", "")).strip(),
        neighborhood=str(payload.get("neighborhood", "")).strip(),
        whatsapp=str(payload.get("whatsapp", "")).replace(" ", ""),
        experience=payload.get("experience", 0),
        bio=str(payload.get("bio", "")).strip(),
        is_verified=False,
    )
    try:
        worker.full_clean()
        worker.save()
    except ValidationError as exc:
        return JsonResponse({"errors": exc.message_dict}, status=400)

    return JsonResponse({"worker": _serialize_worker(worker)}, status=201)


@require_http_methods(["GET", "POST"])
def requests_api(request):
    if request.method == "GET":
        if request.user.is_staff:
            recent = ServiceRequest.objects.select_related("worker")[:25]
        else:
            ids = request.session.get("request_ids", [])
            recent = ServiceRequest.objects.select_related("worker").filter(id__in=ids)[:25]
        return JsonResponse({"requests": [_serialize_request(r) for r in recent]})

    try:
        payload = json.loads(request.body.decode("utf-8"))
    except (ValueError, UnicodeDecodeError):
        return JsonResponse({"error": "Invalid JSON payload."}, status=400)

    if str(payload.get("website", "")).strip():
        return JsonResponse({"error": "Invalid submission."}, status=400)

    worker = get_object_or_404(Worker, pk=payload.get("worker_id"))
    service_req = ServiceRequest(
        worker=worker,
        client_name=str(payload.get("client_name", "")).strip(),
        address=str(payload.get("address", "")).strip(),
        problem=str(payload.get("problem", "")).strip(),
    )
    try:
        service_req.full_clean()
        service_req.save()
    except ValidationError as exc:
        return JsonResponse({"errors": exc.message_dict}, status=400)

    ids = request.session.get("request_ids", [])
    ids.append(service_req.id)
    request.session["request_ids"] = ids[-25:]

    msg = quote(
        f"Salam {worker.name}, AlloM3allem:\n"
        f"Name: {service_req.client_name}\n"
        f"Location: {service_req.address}\n"
        f"Issue: {service_req.problem}"
    )
    whatsapp_url = f"https://wa.me/{worker.whatsapp}?text={msg}"

    return JsonResponse(
        {"request": _serialize_request(service_req), "whatsapp_url": whatsapp_url},
        status=201,
    )
