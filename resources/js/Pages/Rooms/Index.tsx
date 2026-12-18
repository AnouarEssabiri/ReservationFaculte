import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import FormField from '@/Components/FormField';
import RoomCard from '@/Components/RoomCard';
import { Room } from '@/types/domain';
import { Head, router } from '@inertiajs/react';
import { FormEvent, useState } from 'react';

export default function Index({ rooms, filters, buildings }: { rooms: Room[]; filters: Record<string, string>; buildings: string[] }) {
    const [form, setForm] = useState({ search: filters.search || '', type: filters.type || '', building: filters.building || '', capacity: filters.capacity || '' });
    const submit = (e: FormEvent) => { e.preventDefault(); router.get(route('rooms.index'), form, { preserveState: true }); };
    return <AuthenticatedLayout header="Espaces"><Head title="Espaces" />
        <form onSubmit={submit} className="mb-6 grid gap-3 rounded-xl border bg-white p-4 sm:grid-cols-2 lg:grid-cols-5">
            <FormField label="Nom ou code" name="search"><input id="search" className="w-full rounded border-slate-300" value={form.search} onChange={e => setForm({ ...form, search: e.target.value })} /></FormField>
            <FormField label="Type" name="type"><select id="type" className="w-full rounded border-slate-300" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}><option value="">Tous</option><option value="salle">Salle</option><option value="laboratoire">Laboratoire</option></select></FormField>
            <FormField label="Bâtiment" name="building"><select id="building" className="w-full rounded border-slate-300" value={form.building} onChange={e => setForm({ ...form, building: e.target.value })}><option value="">Tous</option>{buildings.map(b => <option key={b}>{b}</option>)}</select></FormField>
            <FormField label="Capacité minimale" name="capacity"><input id="capacity" type="number" min="1" className="w-full rounded border-slate-300" value={form.capacity} onChange={e => setForm({ ...form, capacity: e.target.value })} /></FormField>
            <button className="self-end rounded bg-indigo-700 px-4 py-2 text-white hover:bg-indigo-800">Rechercher</button>
        </form>
        {rooms.length ? <div className="grid gap-4 md:grid-cols-2">{rooms.map(room => <RoomCard key={room.id} room={room} />)}</div> : <p className="rounded-xl border bg-white p-6 text-slate-600">Aucun espace ne correspond aux filtres.</p>}
    </AuthenticatedLayout>;
}
