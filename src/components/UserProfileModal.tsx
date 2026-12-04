import React, { useState, useEffect } from 'react';
import { User, X, Footprints, Clock, Check, ShoppingBag, ArrowRight, ShieldCheck, Heart } from 'lucide-react';
import { FootMeasurements } from '../types';
import { formatCurrency } from '../utils/orderCalculator';

export interface SavedOrder {
  id: string;
  date: string;
  model: string;
  colors: string;
  addonsCount: number;
  total: number;
  measurementsSummary: string;
}

interface UserProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  customerName: string;
  setCustomerName: (name: string) => void;
  customerPhone: string;
  setCustomerPhone: (phone: string) => void;
  measurements: FootMeasurements;
  onSelectSavedOrder?: (order: SavedOrder) => void;
}

export const UserProfileModal: React.FC<UserProfileModalProps> = ({
  isOpen,
  onClose,
  customerName,
  setCustomerName,
  customerPhone,
  setCustomerPhone,
  measurements,
}) => {
  const [orders, setOrders] = useState<SavedOrder[]>([]);
  const [activeTab, setActiveTab] = useState<'profile' | 'history'>('profile');
  const [savedSuccess, setSavedSuccess] = useState<boolean>(false);

  // Load orders from localStorage or set initial demo order if empty
  useEffect(() => {
    try {
      const stored = localStorage.getItem('vivacorazon_order_history');
      if (stored) {
        setOrders(JSON.parse(stored));
      } else {
        // Initial welcome record
        const initialDemo: SavedOrder[] = [
          {
            id: 'VC-PED-1042',
            date: 'Pedido reciente',
            model: 'Fities Técnicas',
            colors: 'Carbón Matte + Blanco Seda',
            addonsCount: 1,
            total: 48000,
            measurementsSummary: '24.5 cm · Talle M (37-38)',
          },
        ];
        setOrders(initialDemo);
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#1A2822]/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-[#FAF9F5] rounded-[36px] max-w-xl w-full p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto border border-[#DFDDD3]">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-6 border-b border-[#E6E3D8]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#1A2822] text-[#EFEFE8] flex items-center justify-center shadow-xs">
              <User className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-widest text-[#4A6B5D] font-semibold block">
                Cuenta de Cliente
              </span>
              <h2 className="text-xl sm:text-2xl font-light text-[#1A2822] font-display">
                {customerName ? `Hola, ${customerName}` : 'Mi Perfil & Historial'}
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[#EFEFE8] text-[#51615A] hover:text-[#1A2822] transition-colors"
            aria-label="Cerrar modal de perfil"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switcher */}
        <div className="flex items-center gap-2 p-1.5 bg-[#E3E0D5] rounded-full my-6">
          <button
            type="button"
            onClick={() => setActiveTab('profile')}
            className={`flex-1 py-2 text-xs font-semibold rounded-full transition-all ${
              activeTab === 'profile'
                ? 'bg-[#FAF9F5] text-[#1A2822] shadow-xs'
                : 'text-[#51615A] hover:text-[#1A2822]'
            }`}
          >
            Datos Personales & Medidas
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('history')}
            className={`flex-1 py-2 text-xs font-semibold rounded-full transition-all flex items-center justify-center gap-1.5 ${
              activeTab === 'history'
                ? 'bg-[#FAF9F5] text-[#1A2822] shadow-xs'
                : 'text-[#51615A] hover:text-[#1A2822]'
            }`}
          >
            <span>Historial de Pedidos</span>
            <span className="px-2 py-0.5 bg-[#DCE8E2] text-[#1A2822] rounded-full text-[10px] tabular-nums">
              {orders.length}
            </span>
          </button>
        </div>

        {/* Tab 1: Profile & Measurements */}
        {activeTab === 'profile' && (
          <form onSubmit={handleSaveProfile} className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#1A2822] block">
                  Nombre Completo:
                </label>
                <input
                  type="text"
                  placeholder="Ej: Lucía Giménez"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-2xl border border-[#D4D1C5] text-xs font-medium text-[#1A2822] bg-white focus:outline-none focus:ring-2 focus:ring-[#8FA89C]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#1A2822] block">
                  Teléfono de Contacto (WhatsApp):
                </label>
                <input
                  type="tel"
                  placeholder="Ej: +54 9 11 3849-2040"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-2xl border border-[#D4D1C5] text-xs font-medium text-[#1A2822] bg-white focus:outline-none focus:ring-2 focus:ring-[#8FA89C]"
                />
              </div>
            </div>

            {/* Saved 3D Measurements Card */}
            <div className="p-5 rounded-[28px] bg-[#EFEFE8] border border-[#DFDDD3] space-y-3">
              <div className="flex items-center gap-2 text-[#1A2822]">
                <Footprints className="w-4 h-4 text-[#4A6B5D]" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Tus Medidas 3D Actuales
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="bg-white p-3 rounded-2xl border border-[#DFDDD3]">
                  <span className="text-[10px] text-[#6B7A73] block uppercase">Largo</span>
                  <span className="font-bold text-[#1A2822] tabular-nums">
                    {measurements.lengthCm ? `${measurements.lengthCm} cm` : 'Sin cargar'}
                  </span>
                </div>
                <div className="bg-white p-3 rounded-2xl border border-[#DFDDD3]">
                  <span className="text-[10px] text-[#6B7A73] block uppercase">Ancho</span>
                  <span className="font-bold text-[#1A2822] tabular-nums">
                    {measurements.widthCm ? `${measurements.widthCm} cm` : 'Estándar'}
                  </span>
                </div>
                <div className="bg-white p-3 rounded-2xl border border-[#DFDDD3]">
                  <span className="text-[10px] text-[#6B7A73] block uppercase">Empeine</span>
                  <span className="font-bold text-[#1A2822] tabular-nums">
                    {measurements.instepCm ? `${measurements.instepCm} cm` : 'Estándar'}
                  </span>
                </div>
              </div>

              <p className="text-[11px] text-[#51615A]">
                Estas dimensiones quedan asociadas a tus futuros pedidos de Viva Corazón para confeccionar tus pares con calce exacto sin volver a medirte.
              </p>
            </div>

            <div className="pt-2 flex items-center justify-between">
              <button
                type="submit"
                className="flex items-center gap-2 py-3 px-6 rounded-full bg-[#f58da6] text-[#1A2822] text-xs font-bold uppercase tracking-wider hover:bg-[#ed5e83] transition-colors shadow-xs"
              >
                {savedSuccess ? (
                  <>
                    <Check className="w-4 h-4 text-[#1A2822]" />
                    <span>Datos Guardados</span>
                  </>
                ) : (
                  <span>Guardar Preferencias</span>
                )}
              </button>

              <button
                type="button"
                onClick={onClose}
                className="text-xs text-[#51615A] hover:text-[#1A2822] underline underline-offset-4"
              >
                Cerrar
              </button>
            </div>
          </form>
        )}

        {/* Tab 2: Order History */}
        {activeTab === 'history' && (
          <div className="space-y-4">
            {orders.length === 0 ? (
              <div className="py-12 text-center space-y-3">
                <ShoppingBag className="w-8 h-8 text-[#8FA89C] mx-auto" />
                <p className="text-xs text-[#51615A]">
                  Aún no tienes pedidos registrados en tu historial.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {orders.map((ord) => (
                  <div
                    key={ord.id}
                    className="p-4 rounded-[24px] bg-[#EFEFE8] border border-[#DFDDD3] space-y-2 hover:bg-[#DCE8E2]/40 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold font-mono text-[#1A2822] bg-white px-2.5 py-0.5 rounded-full border border-[#DFDDD3]">
                        {ord.id}
                      </span>
                      <span className="text-xs font-semibold text-[#1A2822] tabular-nums">
                        {formatCurrency(ord.total)}
                      </span>
                    </div>

                    <div className="flex items-baseline justify-between text-xs pt-1">
                      <span className="font-semibold text-[#1A2822]">{ord.model}</span>
                      <span className="text-[#51615A]">{ord.date}</span>
                    </div>

                    <p className="text-[11px] text-[#51615A]">
                      Combinación: {ord.colors} {ord.addonsCount > 0 ? `· +${ord.addonsCount} agregados` : ''}
                    </p>

                    <div className="pt-2 border-t border-[#DFDDD3] flex items-center justify-between text-[11px]">
                      <span className="text-[#51615A]">
                        Calce: <strong className="text-[#1A2822]">{ord.measurementsSummary}</strong>
                      </span>
                      <span className="text-[#4A6B5D] font-medium flex items-center gap-1">
                        <Check className="w-3 h-3" />
                        Enviado a WhatsApp
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="pt-4 border-t border-[#E6E3D8] flex items-center justify-between text-xs text-[#51615A]">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#4A6B5D]" />
                Historial privado almacenado en tu dispositivo
              </span>
              <button
                type="button"
                onClick={onClose}
                className="text-[#1A2822] font-semibold hover:underline"
              >
                Listo
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
