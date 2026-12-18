import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import type { Colony, Food, NewColony } from '../../types/colony';

import ColonyCard from './ColonyCard';
import NewColonyModal from './NewColonyModal';
import ColonyDetailModal from './ColonyDetailModal';

export default function Colonies() {
    const [colonies, setColonies] = useState<Colony[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);
    const [foods, setFoods] = useState<Food[]>([]);
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const [selectedColony, setSelectedColony] = useState<Colony | null>(null);

    async function handleCreateColony(newColony: NewColony) {
        try {
            const { error } = await supabase
                .from('ants_colonies')
                .insert([newColony]);

            if (error) {
                console.error('Error al crear colonia: ', error.message);
                alert('No se ha podido crear la colonia: ' + error.message);
            } else {
                console.log('Colonia creada.');
                setIsModalOpen(false);
                fetchColonies();
            }
        } catch (err) {
            console.error('Fallo de red al crear la colonia: ', err);
        }
    }
    async function fetchColonies() {
        try {
            const { data, error } = await supabase
                .from('ants_colonies_view')
                .select('*');

            if (error) {
                console.error('Error al traer colonias', error);
                setErrorMsg(
                    error instanceof Error ? error.message : 'Error de conexión'
                );
            } else {
                console.log('Datos recibidos de Supabase', data);
                setColonies(data);
            }
        } catch (error) {
            console.log('Ha fallado algo.', error);
            setErrorMsg(
                error instanceof Error ? error.message : 'Error de conexión',
            );
        } finally {
            setLoading(false);
        }
    }

    async function fetchFoods() {
        try {
            const { data, error } = await supabase
                .from('ants_foods')
                .select('*');

            if (error) {
                console.error('Error al traer los tipos de comida', error);
                setErrorMsg(
                    error instanceof Error ? error.message : 'Error de conexión'
                );
            } else {
                console.log('Datos recibidos de Supabase', data);
                setFoods(data);
            }
        } catch (error) {
            console.log('Ha fallado algo.', error);
            setErrorMsg(
                error instanceof Error ? error.message : 'Error de conexión',
            );
        } finally {
            setLoading(false);
        }
    }
    async function handleFeed(colonyId: string, food: Food, amount: number) {
        try {
            const { error } = await supabase.from('ants_colony_logs').insert([
                {
                    colony_id: colonyId,
                    food_id: food.id,
                    log_type: 'feeding',
                    details: `${food.name} (${amount}) ${food.unit}`,
                    amount: amount,
                    unit: food.unit,
                },
            ]);

            if (error) {
                console.log('Error al registrar alimantos: ', error);
                setErrorMsg(
                    error instanceof Error ? error.message : 'Error de conexión'
                );
            } else {
                const datos = {
                    colony_id: colonyId,
                    food_id: food.id,
                    log_type: 'feeding',
                    details: `${food.name} (${amount}) ${food.unit}`,
                    amount: amount,
                    unit: food.unit,
                };
                console.log('Datos insertados correctamente: ', datos);
                fetchColonies();
            }
        } catch (error) {
            console.error('Algo ha fallado: ', error);
        }
    }

    useEffect(() => {
        fetchColonies();
        fetchFoods();
    }, []);

    if (loading) {
        return (
            <div className="p-4 text-gray-500 animate-pulse">
                Cargando colonias...
            </div>
        );
    }

    if (errorMsg) {
        return (
            <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
                <p className="font-semibold">Ha ocurrido un error:</p>
                <p className="text-sm">{errorMsg}</p>
            </div>
        );
    }

    if (colonies.length === 0) {
        return (
            <div className="p-8 text-center text-gray-500 border-2 border-dashed rounder-lg">
                <p className="text-lg font-medium">
                    {' '}
                    No hay colonias registradas
                </p>
                <p className="text-sm text-gray-400">
                    ¡Pronto podrás añadir tu colonia desde aqui!
                </p>
            </div>
        );
    }

    return (
        <>
            <header className="flex flex-row justify-between my-5">
                <h1 className="p-4 text-2xl font-bold">Colonias</h1>
                <button
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                    className="px-4 py-0 bg-amber-500 hover:bg-amber-600 text-white font-medium rounded-lg text-sm shadow-sm "
                >
                    + Nueva Colonia
                </button>
            </header>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(320px,1fr))] gap-6">
                {colonies.map((colony) => (
                    <ColonyCard
                        key={colony.id}
                        colony={colony}
                        onFeed={handleFeed}
                        foods={foods}
                        onSelect={() => setSelectedColony(colony)}
                    />
                ))}
            </div>
            <NewColonyModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleCreateColony}
            />

            <ColonyDetailModal
                colony={selectedColony}
                onClose={() => setSelectedColony(null)}
            />
        </>
    );
}
