<?php

namespace Database\Factories;

use App\Models\Room;
use Illuminate\Database\Eloquent\Factories\Factory;

class RoomFactory extends Factory
{
    protected $model = Room::class;

    public function definition(): array
    {
        return [
            'code' => fake()->unique()->bothify('ESP-###'),
            'name' => fake()->words(3, true),
            'type' => fake()->randomElement(['salle', 'laboratoire']),
            'building' => 'Bâtiment fictif '.fake()->randomLetter(),
            'capacity' => fake()->numberBetween(10, 80),
            'equipment' => 'Vidéoprojecteur',
            'description' => null,
            'is_active' => true,
        ];
    }
}
