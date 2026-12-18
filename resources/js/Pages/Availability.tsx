import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import FormField from '@/Components/FormField';
import RoomCard from '@/Components/RoomCard';
import { Room } from '@/types/domain';
import { Head, router, usePage } from '@inertiajs/react';
import { FormEvent, useState } from 'react';

export default function Availability({ rooms, filters, searched }: { rooms: Room[]; filters: Record<string, string>; searched: boolean }) {
    const [form, setForm] = useState({ date: filters.date || '', start_time: filters.start_time || '', end_time: filters.end_time || '', type: filters.type || '', capacity: filters.capacity || '' });
    const errors = usePage().props.errors as Record<string, string>;
    const submit = (e: FormEvent) => { e.preventDefault(); router.get(route('availability.index'), form, { preserveState: true }); };
    return <AuthenticatedLayout header="Chercher une disponibilité"><Head title="Disponibilités" />
        <form onSubmit={submit} className="grid gap-4 rounded-xl border bg-white p-5 sm:grid-cols-2 lg:grid-cols-3">
            <FormField label="Date" name="date" error={errors.date}><input required id="date" type="date" className="w-full rounded border-slate-300" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} /></FormField>
            <FormField label="Début" name="start_time" error={errors.start_time}><input required id="start_time" type="time" className="w-full rounded border-slate-300" value={form.start_time} onChange={e => setForm({ ...form, start_time: e.target.value })} /></FormField>
            <FormField label="Fin" name="end_time" error={errors.end_time}><input required id="end_time" type="time" className="w-full rounded border-slate-300" value={form.end_time} onChange={e => setForm({ ...form, end_time: e.target.value })} /></FormField>
            <FormField label="Type" name="type"><select id="type" className="w-full rounded border-slate-300" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}><option value="">Tous</option><option value="salle">Salle</option><option value="laboratoire">Laboratoire</option></select></FormField>
            <FormField label="Capacité minimale" name="capacity" error={errors.capacity}><input id="capacity" type="number" min="1" className="w-full rounded border-slate-300" value={form.capacity} onChange={e => setForm({ ...form, capacity: e.target.value })} /></FormField>
            <button className="self-end rounded bg-indigo-700 px-4 py-2 text-white">Rechercher</button>
        </form>
        {searched && <section className="mt-8"><h2 className="mb-4 text-xl font-semibold">Espaces disponibles</h2>{rooms.length ? <div className="grid gap-4 md:grid-cols-2">{rooms.map(room => <RoomCard key={room.id} room={room} slot={{ date: filters.date, start_time: filters.start_time, end_time: filters.end_time }} />)}</div> : <p className="rounded-xl border bg-white p-6 text-slate-600">Aucun espace disponible pour ce créneau. Essayez une autre heure ou une autre date.</p>}</section>}
    </AuthenticatedLayout>;
}
