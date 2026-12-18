<?php

namespace App\Http\Controllers;

use App\Models\Reservation;
use App\Models\Room;
use App\Services\ReservationService;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class AdminReservationController extends Controller
{
    public function index(Request $request)
    {
        $filters = $request->validate([
            'status' => ['nullable', Rule::in(['pending', 'approved', 'rejected', 'canceled'])],
            'date' => ['nullable', 'date_format:Y-m-d'],
            'room_id' => ['nullable', 'integer', 'exists:rooms,id'],
            'requester' => ['nullable', 'string', 'max:100'],
        ]);
        $reservations = Reservation::with('room', 'user')
            ->when($filters['status'] ?? null, fn ($q, $value) => $q->where('status', $value))
            ->when($filters['date'] ?? null, fn ($q, $value) => $q->whereDate('date', $value))
            ->when($filters['room_id'] ?? null, fn ($q, $value) => $q->where('room_id', $value))
            ->when($filters['requester'] ?? null, fn ($q, $value) => $q->whereHas('user', fn ($q) => $q->where('name', 'like', "%{$value}%")->orWhere('email', 'like', "%{$value}%")))
            ->orderByRaw("CASE WHEN status = 'pending' THEN 0 ELSE 1 END")
            ->orderByDesc('date')->get();
        return Inertia::render('Admin/Reservations', ['reservations' => $reservations, 'filters' => $filters, 'rooms' => Room::orderBy('name')->get(['id', 'name', 'code'])]);
    }

    public function approve(Reservation $reservation, ReservationService $service)
    {
        $service->decide($reservation, Reservation::APPROVED, null);
        return back()->with('success', 'Demande approuvée.');
    }

    public function reject(Request $request, Reservation $reservation, ReservationService $service)
    {
        $data = $request->validate(['admin_note' => ['nullable', 'string', 'max:2000']]);
        $service->decide($reservation, Reservation::REJECTED, $data['admin_note'] ?? null);
        return back()->with('success', 'Demande refusée.');
    }
}
