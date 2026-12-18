<?php

namespace App\Http\Controllers;

use App\Models\Reservation;
use App\Models\Room;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function __invoke(Request $request)
    {
        $user = $request->user();
        $query = $user->isAdministrator() ? Reservation::query() : $user->reservations();
        return Inertia::render('Dashboard', [
            'counts' => [
                'pending' => (clone $query)->where('status', 'pending')->count(),
                'approved' => (clone $query)->where('status', 'approved')->count(),
                'rejected' => (clone $query)->where('status', 'rejected')->count(),
                'canceled' => (clone $query)->where('status', 'canceled')->count(),
                'activeRooms' => $user->isAdministrator() ? Room::where('is_active', true)->count() : null,
            ],
            'upcoming' => (clone $query)->with('room')->whereDate('date', '>=', today())->whereIn('status', ['pending', 'approved'])->orderBy('date')->orderBy('start_time')->limit(5)->get(),
        ]);
    }
}
