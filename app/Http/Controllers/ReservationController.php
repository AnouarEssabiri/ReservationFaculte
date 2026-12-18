<?php

namespace App\Http\Controllers;

use App\Models\Reservation;
use App\Models\Room;
use App\Services\ReservationService;
use App\Support\ReservationRules;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class ReservationController extends Controller
{
    public function index(Request $request)
    {
        $filters = $request->validate(['period' => ['nullable', Rule::in(['upcoming', 'past'])], 'status' => ['nullable', Rule::in(['pending', 'approved', 'rejected', 'canceled'])]]);
        $reservations = $request->user()->reservations()->with('room')
            ->when(($filters['period'] ?? null) === 'upcoming', fn ($q) => $q->whereDate('date', '>=', today()))
            ->when(($filters['period'] ?? null) === 'past', fn ($q) => $q->whereDate('date', '<', today()))
            ->when($filters['status'] ?? null, fn ($q, $value) => $q->where('status', $value))
            ->orderByDesc('date')->orderBy('start_time')->get();
        return Inertia::render('Reservations/Index', ['reservations' => $reservations, 'filters' => $filters]);
    }

    public function create(Room $room)
    {
        abort_unless($room->is_active, 404);
        return Inertia::render('Reservations/Create', ['room' => $room, 'slot' => request()->only(['date', 'start_time', 'end_time'])]);
    }

    public function store(Request $request, Room $room, ReservationService $service)
    {
        $data = $request->validate(ReservationRules::slot() + ['purpose' => ['required', 'string', 'min:5', 'max:2000']]);
        $reservation = $service->reserve($request->user(), $room, $data);
        return redirect()->route('reservations.show', $reservation)->with('success', 'Demande de réservation envoyée.');
    }

    public function show(Request $request, Reservation $reservation)
    {
        abort_unless($reservation->user_id === $request->user()->id || $request->user()->isAdministrator(), 403);
        return Inertia::render('Reservations/Show', ['reservation' => $reservation->load('room', 'user')]);
    }

    public function cancel(Request $request, Reservation $reservation, ReservationService $service)
    {
        abort_unless($reservation->user_id === $request->user()->id, 403);
        $service->cancel($reservation);
        return back()->with('success', 'Réservation annulée.');
    }
}
