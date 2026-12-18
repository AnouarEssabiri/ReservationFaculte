export type Room = {
    id: number; code: string; name: string; type: 'salle' | 'laboratoire';
    building: string; capacity: number; equipment: string | null;
    description: string | null; is_active: boolean;
};

export type Reservation = {
    id: number; date: string; start_time: string; end_time: string;
    purpose: string; status: 'pending' | 'approved' | 'rejected' | 'canceled';
    admin_note: string | null; room: Room;
    user?: { id: number; name: string; email: string };
};
