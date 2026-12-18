import type { Colony, Food } from '../../types/colony';
import getFeedingBadge from '../../utils/utilityFunctions';
import { useState } from 'react';

interface ColonyCardProps {
    colony: Colony;
    onFeed?: (colonyId: string, food: Food, amount: number) => void;
    foods?: Food[];
    onSelect?: () => void;
}

export default function ColonyCard({
    colony,
    onFeed,
    foods = [],
    onSelect,
}: ColonyCardProps) {
    const [amount, setAmount] = useState<number>(1);
    const [selectedFood, setSelectedFood] = useState<Food | null>(null);

    const alimento = getFeedingBadge(colony.last_fed_at, colony.last_food_icon);

    return (
        <div className="flex flex-col justify-start w-full max-w-[374px] min-h-[200px] p-6 bg-white border border-solid border-slate-300 rounded-xl">
            <header className="flex justify-between items-start w-full bg-white border-b border-slate-200">
                <h2
                    onClick={onSelect}
                    className="items-start mb-2 p-0 text-2xl font-bold text-slate-800"
                >
                    {colony.name}
                    <p className="text-slate-600 leading-relaxed font-light text-sm">
                        {colony.species}
                    </p>
                </h2>
                <div className="flex justify-end flex-col items-end p-0 m-0 text-right gap-2">
                    <em className="flex-col italic text-slate-600 text-xs">
                        {colony.foundation_date
                            ? new Date(
                                  colony.foundation_date
                              ).toLocaleDateString()
                            : ''}
                    </em>
                    <button
                        className="w-fit h-fit px-2 py-1 m-0 font-semibold text-green-50 text-xs bg-green-700 rounded-lg border-0 shadow-sm hover:bg-blue-700 transition-colors focus:ring-2 focus:ring-blue-500 capitalize"
                        type="button"
                    >
                        {colony.status === 'active' ? 'Activa' : colony.status}
                    </button>
                </div>
            </header>

            <div className="flex-row grid grid-cols-2 p-0 my-1">
                <p className="text-base font-normal text-slate-600 leading-relaxed">
                    👑 {colony.queen_name}
                </p>
                <p className="text-base font-normal text-slate-600 leading-relaxed">
                    👷🏽 {colony.worker_count}
                </p>
                <p className="text-base font-normal text-slate-600 leading-relaxed">
                    📦 {colony.foraging_box}
                </p>
                <p className="text-base font-normal text-slate-600 leading-relaxed">
                    🏠 {colony.nest_type}
                </p>
            </div>
            <hr className="w-full m-0 border-t border-slate-200" />
            <section className="flex flex-row items-center justify-between w-full p-0 my-1">
                <strong className="font-bold text-slate-900 text-xs">
                    Último Alimento
                </strong>
                {colony.last_fed_at ? (
                    <div className="flex items-center gap-1.5">
                        <span className={alimento.classes}>
                            {alimento.badge}
                        </span>
                        <em className="italic text-slate-600 text-xs">
                            {new Date(colony.last_fed_at).toLocaleDateString()}
                        </em>
                    </div>
                ) : (
                    <span className={alimento.classes}>{alimento.badge}</span>
                )}
            </section>
            <section className="flex-col grid grid-cols-3 gap-1 w-full px-0 py-2">
                {foods?.map((food) => (
                    <button
                        key={food.id}
                        type="button"
                        onClick={() => {
                            setSelectedFood(food);
                            setAmount(1);
                        }}
                        className="h-fit w-full px-2 py-1 font-semibold text-center text-xs text-white bg-orange-500 rounded-lg border-0 shadow-sm hover:bg-blue-700 transition-colors focus:ring-2 focus:ring-blue-500 cursor-pointer"
                    >
                        {food.icon} {food.name}
                    </button>
                ))}
            </section>

            {selectedFood && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-xl shadow-xl max-w-sm w-full p-5 text-gray-800">
                        {/* 1. Título y Alimento */}
                        <h3 className="font-bold text-lg">
                            Alimentar a {colony.name}
                        </h3>
                        <p className="text-sm text-gray-500 mb-4">
                            Suministrar {selectedFood.icon} {selectedFood.name}
                        </p>

                        {/* 2. Stepper: [-] [ Input ] [+] y la Unidad */}
                        <div className="flex items-center justify-center gap-3 my-4">
                            <button
                                type="button"
                                onClick={() =>
                                    setAmount((prev) => Math.max(1, prev - 1))
                                }
                                className="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 text-xl font-bold flex items-center justify-center"
                            >
                                -
                            </button>

                            <input
                                type="number"
                                min="1"
                                value={amount}
                                onChange={(e) =>
                                    setAmount(
                                        Math.max(1, Number(e.target.value))
                                    )
                                }
                                className="w-20 text-center font-bold text-xl border rounded-lg p-2"
                            />

                            <button
                                type="button"
                                onClick={() => setAmount((prev) => prev + 1)}
                                className="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 text-xl font-bold flex items-center justify-center"
                            >
                                +
                            </button>

                            <span className="font-semibold text-gray-600 text-sm">
                                {selectedFood.unit}
                            </span>
                        </div>

                        <div className="flex justify-end gap-2 mt-6">
                            <button
                                type="button"
                                onClick={() => setSelectedFood(null)}
                                className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg"
                            >
                                Cancelar
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    onFeed?.(colony.id, selectedFood, amount);
                                    console.log(
                                        `Alimentando ${amount} ${selectedFood.unit} de ${selectedFood.name}`
                                    );
                                    setSelectedFood(null);
                                }}
                                className="px-4 py-2 text-sm bg-amber-500 hover:bg-amber-600 text-white font-medium rounded-lg"
                            >
                                Confirmar
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
