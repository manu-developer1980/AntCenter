import { useState } from 'react';
import type { NewColony } from '../../types/colony';

interface NewColonyModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (colony: NewColony) => void;
}

export default function NewColonyModal({
    isOpen,
    onClose,
    onSave,
}: NewColonyModalProps) {
    const [formData, setFormData] = useState<NewColony>({
        name: '',
        species: '',
        queen_name: '',
        foundation_date: new Date().toISOString().split('T')[0],
        worker_count: 0,
        nest_type: 'Tubo de Ensayo',
        foraging_box: null,
        status: 'active',
        notes: '',
    });

    function handleSubmit(e: React.SubmitEvent) {
        e.preventDefault();
        onSave(formData);
    }
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6 text-gray-800 max-h-[90vh] overflow-y-auto">
                {/* Cabecera */}
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold">Nueva Colonia</h2>
                    <button
                        type="button"
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 text-xl font-bold"
                    >
                        ✕
                    </button>
                </div>

                {/* Formulario */}
                <form
                    onSubmit={handleSubmit}
                    className="space-y-4"
                >
                    {/* 1. Nombre */}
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

                    {/* 2. Especie y Reina en dos columnas */}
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

                    {/* 3. Fecha y Obreras en dos columnas */}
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
                                Obreras Iniciales
                            </label>
                            <input
                                type="number"
                                min="0"
                                value={formData.worker_count}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        worker_count: Number(e.target.value),
                                    })
                                }
                                className="w-full border rounded-lg p-2 text-sm focus:outline-amber-500"
                            />
                        </div>
                    </div>

                    {/* 4. Tipo de Nido (Desplegable con tu tipo estricto) */}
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

                    {/* 5. Botones de Acción */}
                    <div className="flex justify-end gap-2 pt-4 border-t">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 text-sm bg-amber-500 hover:bg-amber-600 text-white font-medium rounded-lg"
                        >
                            Guardar Colonia
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
