<?php

return [
    'required' => 'Le champ :attribute est obligatoire.',
    'string' => 'Le champ :attribute doit être un texte.',
    'integer' => 'Le champ :attribute doit être un nombre entier.',
    'min' => ['numeric' => 'Le champ :attribute doit être au moins :min.', 'string' => 'Le champ :attribute doit contenir au moins :min caractères.'],
    'max' => ['numeric' => 'Le champ :attribute ne peut dépasser :max.', 'string' => 'Le champ :attribute ne peut dépasser :max caractères.'],
    'email' => 'Saisissez une adresse e-mail valide.',
    'unique' => 'Cette valeur de :attribute est déjà utilisée.',
    'exists' => 'La valeur choisie pour :attribute est introuvable.',
    'in' => 'La valeur choisie pour :attribute est invalide.',
    'date_format' => 'Le format du champ :attribute est invalide.',
    'after' => 'Le champ :attribute doit être après :date.',
    'after_or_equal' => 'Le champ :attribute doit être aujourd’hui ou plus tard.',
    'confirmed' => 'La confirmation du champ :attribute ne correspond pas.',
    'current_password' => 'Le mot de passe actuel est incorrect.',
    'attributes' => [
        'name' => 'nom', 'email' => 'adresse e-mail', 'password' => 'mot de passe',
        'code' => 'code', 'type' => 'type', 'building' => 'bâtiment', 'capacity' => 'capacité',
        'date' => 'date', 'start_time' => 'heure de début', 'end_time' => 'heure de fin',
        'purpose' => 'motif', 'admin_note' => 'note', 'requester' => 'demandeur',
    ],
];
