import { useEffect, useState } from 'react';
import type { NewColony, Colony, ColonyLog } from '../../types/colony';
import { supabase } from '../../lib/supabase';

interface ColonyModalProps {
    isOpen: boolean;
    colony: Colony | null;
    onClose: () => void;
    onSave: (data: NewColony, colonyId?: string) => void;
}

interface ExtendedLog extends ColonyLog {
    ants_foods?: { name: string; icon: string } | null;
}

export default function ColonyModal({
    isOpen,
    colony,
    onClose,
    onSave,
}: ColonyModalProps) {
    const [formData, setFormData] = useState<NewColony>({
        name: colony?.name || '',
        species: colony?.species || '',
        queen_name: colony?.queen_name || '',
        foundation_date:
            colony?.foundation_date || new Date().toISOString().split('T')[0],
        worker_count: colony?.worker_count ?? 0,
        nest_type: colony?.nest_type || 'Tubo de Ensayo',
        foraging_box: colony?.foraging_box ?? null,
        status: colony?.status || 'active',
        notes: colony?.notes || '',
    });
    const [logs, setLogs] = useState<ExtendedLog[]>([]);
    const [loadingLogs, setLoadingLogs] = useState<boolean>(false);
    const [isEditing, setIsEditing] = useState<boolean>(false);

    useEffect(() => {
        setIsEditing(false);
        setFormData({
            name: colony?.name || '',
            species: colony?.species || '',
            queen_name: colony?.queen_name || '',
            foundation_date:
                colony?.foundation_date ||
                new Date().toISOString().split('T')[0],
            worker_count: colony?.worker_count ?? 0,
            nest_type: colony?.nest_type || 'Tubo de Ensayo',
            foraging_box: colony?.foraging_box ?? null,
            status: colony?.status || 'active',
            notes: colony?.notes || '',
        });

        if (colony) {
            setLoadingLogs(true);
            supabase
                .from('ants_colony_logs')
                .select('*, ants_foods(name, icon)')
                .eq('colony_id', colony.id)
                .order('created_at', { ascending: false })
                .then(({ data }) => {
                    setLogs(data || []);
                    setLoadingLogs(false);
                });
        } else {
            setLogs([]);
        }
    }, [colony?.id]);

    function handleSubmit(e: React.SubmitEvent) {
        e.preventDefault();
        onSave(formData, colony?.id);
        setIsEditing(false);
    }
    if (!isOpen) return null;

    const showForm = !colony || isEditing;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-xl max-w-lg w-full p-6 text-gray-800 max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-start border-b pb-3 mb-4">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800">
                            {colony ? colony.name : 'Nueva Colonia'}
                        </h2>
                        {colony && (
                            <p className="text-slate-500 italic text-sm">
                                {colony.species}
                            </p>
                        )}
                    </div>
                    <div className="flex items-center gap-2">
                        {colony && (
                            <button
                                type="button"
                                onClick={() => setIsEditing(!isEditing)}
                                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                                    isEditing
                                        ? 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                                        : 'bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100'
                                }`}
                            >
                                <span>✏️</span>
                                <span>
                                    {isEditing ? 'Cancelar edición' : 'Editar'}
                                </span>
                            </button>
                        )}
                        <button
                            type="button"
                            onClick={onClose}
                            className="text-gray-400 hover:text-gray-600 text-2xl font-bold p-1 leading-none"
                        >
                            ✕
                        </button>
                    </div>
                </div>

                {showForm ? (
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-xs font-semibold text-gray-600 mb-1">
                                Nombre
                            </label>
                            <input
                                type="text"
                                required
                                placeholder="Ej: Colonia Alpha"
                                value={formData.name}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        name: e.target.value,
                                    })
                                }
                                className="w-full border rounded-lg p-2 text-sm focus:outline-amber-500"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 mb-1">
                                    Especie
                                </label>
                                <input
                                    type="text"
                                    required
                                    placeholder="Messor barbarus"
                                    value={formData.species}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            species: e.target.value,
                                        })
                                    }
                                    className="w-full border rounded-lg p-2 text-sm focus:outline-amber-500"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 mb-1">
                                    Nombre Reina
                                </label>
                                <input
                                    type="text"
                                    required
                                    placeholder="Rea"
                                    value={formData.queen_name}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            queen_name: e.target.value,
                                        })
                                    }
                                    className="w-full border rounded-lg p-2 text-sm focus:outline-amber-500"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 mb-1">
                                    Fecha Fundación
                                </label>
                                <input
                                    type="date"
                                    value={formData.foundation_date}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            foundation_date: e.target.value,
                                        })
                                    }
                                    className="w-full border rounded-lg p-2 text-sm focus:outline-amber-500"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 mb-1">
                                    Obreras
                                </label>
                                <input
                                    type="number"
                                    min="0"
                                    value={formData.worker_count}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            worker_count: Number(
                                                e.target.value,
                                            ),
                                        })
                                    }
                                    className="w-full border rounded-lg p-2 text-sm focus:outline-amber-500"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 mb-1">
                                    Tipo de Hormiguero
                                </label>
                                <select
                                    value={formData.nest_type}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            nest_type: e.target.value as any,
                                        })
                                    }
                                    className="w-full border rounded-lg p-2 text-sm bg-white focus:outline-amber-500"
                                >
                                    <option value="Tubo de Ensayo">
                                        Tubo de Ensayo
                                    </option>
                                    <option value="Nido Fundacional">
                                        Nido Fundacional
                                    </option>
                                    <option value="Nido Definitivo">
                                        Nido Definitivo
                                    </option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 mb-1">
                                    Tipo de Caja de Forrajeo
                                </label>
                                <select
                                    value={formData.foraging_box ?? 'null'}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            foraging_box:
                                                e.target.value === 'null'
                                                    ? null
                                                    : (e.target.value as any),
                                        })
                                    }
                                    className="w-full border rounded-lg p-2 text-sm bg-white focus:outline-amber-500"
                                >
                                    <option value="null">Ninguna</option>
                                    <option value="1x1">1x1</option>
                                    <option value="2x1">2x1</option>
                                    <option value="2x2">2x2</option>
                                </select>
                            </div>
                        </div>

                        <div className="flex justify-end gap-2 pt-4 border-t">
                            <button
                                type="button"
                                onClick={() =>
                                    isEditing ? setIsEditing(false) : onClose()
                                }
                                className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg"
                            >
                                Cancelar
                            </button>
                            <button
                                type="submit"
                                className="px-4 py-2 text-sm bg-amber-500 hover:bg-amber-600 text-white font-medium rounded-lg"
                            >
                                {colony ? 'Guardar Cambios' : 'Guardar Colonia'}
                            </button>
                        </div>
                    </form>
                ) : (
                    <>
                        <div className="grid grid-cols-2 gap-3 p-3 bg-slate-50 rounded-lg text-sm mb-6 border border-slate-200">
                            <p>
                                👑 <strong>Reina:</strong> {colony.queen_name}
                            </p>
                            <p>
                                👷🏽 <strong>Obreras:</strong>{' '}
                                {colony.worker_count}
                            </p>
                            <p>
                                🏠 <strong>Nido:</strong>{' '}
                                {colony.nest_type || 'No especificado'}
                            </p>
                            <p>
                                📦 <strong>Forrajeo:</strong>{' '}
                                {colony.foraging_box || 'Sin forrajeo'}
                            </p>
                            <p className="col-span-2 text-xs text-slate-500">
                                📅 <strong>Fundación:</strong>{' '}
                                {new Date(
                                    colony.foundation_date,
                                ).toLocaleDateString()}
                            </p>
                        </div>

                        <div>
                            <h3 className="font-bold text-base text-slate-800 mb-3 flex items-center gap-2">
                                🍽️ Historial de Alimentación
                            </h3>
                            {loadingLogs ? (
                                <p className="text-sm text-gray-400 animate-pulse">
                                    Cargando registros...
                                </p>
                            ) : logs.length === 0 ? (
                                <p className="text-sm text-gray-400 italic">
                                    No hay registros de comida todavía.
                                </p>
                            ) : (
                                <ul className="space-y-2 max-h-60 overflow-y-auto pr-1">
                                    {logs.map((log) => (
                                        <li
                                            key={log.id}
                                            className="flex justify-between items-center p-2.5 bg-white border border-slate-200 rounded-lg text-sm shadow-sm"
                                        >
                                            <div className="flex items-center gap-2">
                                                <span className="text-lg">
                                                    {log.ants_foods?.icon ||
                                                        '🍽️'}
                                                </span>
                                                <div>
                                                    <p className="font-semibold text-slate-700">
                                                        {log.ants_foods?.name ||
                                                            log.details}
                                                    </p>
                                                    {log.amount && (
                                                        <p className="text-xs text-slate-500">
                                                            {log.amount}{' '}
                                                            {log.unit}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                            <span className="text-xs text-slate-400">
                                                {new Date(
                                                    log.created_at,
                                                ).toLocaleDateString()}{' '}
                                                {new Date(
                                                    log.created_at,
                                                ).toLocaleTimeString([], {
                                                    hour: '2-digit',
                                                    minute: '2-digit',
                                                })}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>

                        <div className="flex justify-end mt-6 pt-3 border-t">
                            <button
                                type="button"
                                onClick={onClose}
                                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-lg text-sm"
                            >
                                Cerrar
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
