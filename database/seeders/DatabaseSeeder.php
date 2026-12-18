<?php

namespace Database\Seeders;

use App\Models\Room;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        foreach ([
            ['code' => 'FIC-S101', 'name' => 'Salle des Atlas', 'type' => 'salle', 'building' => 'Bâtiment Atlas', 'capacity' => 40, 'equipment' => 'Vidéoprojecteur, tableau blanc'],
            ['code' => 'FIC-S102', 'name' => 'Salle des Oliviers', 'type' => 'salle', 'building' => 'Bâtiment Atlas', 'capacity' => 24, 'equipment' => 'Tableau blanc'],
            ['code' => 'FIC-L201', 'name' => 'Laboratoire Horizon', 'type' => 'laboratoire', 'building' => 'Bâtiment Horizon', 'capacity' => 20, 'equipment' => '20 postes informatiques'],
            ['code' => 'FIC-L202', 'name' => 'Laboratoire Lumière', 'type' => 'laboratoire', 'building' => 'Bâtiment Horizon', 'capacity' => 16, 'equipment' => 'Paillasses, prises électriques'],
        ] as $room) {
            Room::firstOrCreate(['code' => $room['code']], $room + ['is_active' => true, 'description' => 'Espace de démonstration fictif.']);
        }
    }
}
