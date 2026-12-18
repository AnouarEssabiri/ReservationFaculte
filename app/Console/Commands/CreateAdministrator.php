<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Hash;

class CreateAdministrator extends Command
{
    protected $signature = 'app:create-administrator {email} {--name=}';
    protected $description = 'Créer ou promouvoir un administrateur local';

    public function handle(): int
    {
        $password = $this->secret('Mot de passe administrateur');
        if (! $password || strlen($password) < 12) {
            $this->error('Utilisez au moins 12 caractères.');
            return self::FAILURE;
        }
        User::updateOrCreate(['email' => $this->argument('email')], [
            'name' => $this->option('name') ?: 'Administrateur',
            'password' => Hash::make($password),
            'role' => 'administrator',
        ]);
        $this->info('Administrateur prêt.');
        return self::SUCCESS;
    }
}
