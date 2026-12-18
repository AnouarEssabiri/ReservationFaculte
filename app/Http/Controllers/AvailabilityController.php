<?php

namespace App\Http\Controllers;

use App\Models\Room;
use App\Support\ReservationRules;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class AvailabilityController extends Controller
{
    public function index(Request $request)
    {
        $filters = $request->validate([
            'date' => ['nullable', 'date_format:Y-m-d', 'after_or_equal:today'],
            'start_time' => ['nullable', 'date_format:H:i'],
            'end_time' => ['nullable', 'date_format:H:i', 'after:start_time'],
            'type' => ['nullable', Rule::in(['salle', 'laboratoire'])],
            'capacity' => ['nullable', 'integer', 'min:1'],
        ]);
        $searched = $request->hasAny(['date', 'start_time', 'end_time']);
        if ($searched) {
            $filters = $request->validate(ReservationRules::slot() + ['type' => ['nullable', Rule::in(['salle', 'laboratoire'])], 'capacity' => ['nullable', 'integer', 'min:1']]);
        }
        $rooms = $searched ? Room::where('is_active', true)
            ->when($filters['type'] ?? null, fn ($q, $value) => $q->where('type', $value))
            ->when($filters['capacity'] ?? null, fn ($q, $value) => $q->where('capacity', '>=', $value))
            ->whereDoesntHave('reservations', fn ($q) => $q->whereDate('date', $filters['date'])
                ->whereIn('status', ['pending', 'approved'])
                ->where('start_time', '<', $filters['end_time'].':00')
                ->where('end_time', '>', $filters['start_time'].':00'))
            ->orderBy('name')->get() : [];
        return Inertia::render('Availability', ['rooms' => $rooms, 'filters' => $filters, 'searched' => $searched]);
    }
}
