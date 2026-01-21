"use client"

import React from "react"
import { format } from "date-fns";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { formatNumberWithCommas } from "@/utils/validations";
import {
    UserIcon,
    PhoneIcon,
    EnvelopeIcon,
    ChatBubbleLeftIcon,
    CalendarIcon,
    HomeIcon,
    UsersIcon,
    CurrencyDollarIcon,
    ClockIcon,
    CreditCardIcon,
    BriefcaseIcon,
    CheckCircleIcon,
    XCircleIcon,
    ExclamationCircleIcon,
    PencilSquareIcon,
    XMarkIcon,
} from "@heroicons/react/24/outline"
import CustomButton from "@/components/Buttons/StepButton";

interface ProspectInfo {
    id_prospecto?: number,
    nombre_prospecto: string,
    apellido_prospecto: string,
    telefono_prospecto: string,
    email_prospecto: string,
    metodo_contacto_prospecto: string,
    fecha_registro_prospecto: string,
    tipo_propiedad_prospecto: string,
    tipo_operacion_prospecto: string,
    ubicacion_deseada_prospecto: string,
    presupuesto_estimado_prospecto: string,
    plazo_urgencia_prospecto: string,
    financiacion_prospecto: boolean,
    tipo_pago_prospecto: string,
    requisitos_adicionales_prospecto: string,
    estado_potencial_prospecto: string,
    responsable_prospecto: string,
    fecha_ultimo_contacto_prospecto: string,
    siguiente_paso_prospecto: string,
    nota_prospecto: string,
    tipo_propiedad_venta_prospecto: boolean,
    ingreso_prospecto: string,
    referido_por_prospecto: string,
    origen_prospecto: string
}

interface ProspectModalProps {
    isOpen: boolean
    onClose: () => void
    onEdit?: () => void
    guarants: any;
}

export const getLeadStatusColor = (status: string): string => {
    switch (status.toLowerCase()) {
        case "nuevo":
            // Prospecto recién ingresado
            return "bg-blue-500 text-white";
        case "contactado":
            // Primer contacto realizado
            return "bg-yellow-500 text-black";
        case "interesado":
            // Muestra interés en la oferta
            return "bg-green-500 text-white";
        case "cita programada":
            // Reunión o llamada agendada
            return "bg-purple-500 text-white";
        case "demostración/visita":
            // Recibió demo o visitó el inmueble
            return "bg-teal-500 text-white";
        case "propuesta enviada":
            // Se le envió una cotización o propuesta
            return "bg-indigo-500 text-white";
        case "seguimiento":
            // En proceso de seguimiento
            return "bg-teal-700 text-white";
        case "negociación":
            // Se está negociando precio o condiciones
            return "bg-orange-500 text-white";
        case "pendiente de decisión":
            // Prospecto indeciso o en espera de respuesta
            return "bg-pink-500 text-white";
        case "cerrado":
            // Venta concretada
            return "bg-green-700 text-white";
        case "post-venta":
            // Seguimiento tras la compra
            return "bg-blue-700 text-white";
        case "referido":
            // Cliente que recomienda a otros
            return "bg-indigo-600 text-white";
        case "no calificado":
            // No cumple con el perfil deseado
            return "bg-gray-400 text-white";
        case "perdido":
            // Prospecto descartado por falta de interés o decisión negativa
            return "bg-red-500 text-white";
        case "inactivo":
            // No responde a los intentos de contacto
            return "bg-gray-500 text-white";
        default:
            // Caso por defecto para estados no contemplados
            return "bg-gray-500 text-white";
    }
};


const GuarantstModal: React.FC<ProspectModalProps> = ({ isOpen, onClose, onEdit, guarants }) => {
    console.log("🚀 ~ guarants:", guarants)

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[700px]">
                <DialogHeader className="flex flex-row items-center justify-between">
                    <DialogTitle className="text-2xl font-bold">Información del Garante</DialogTitle>

                </DialogHeader>
                <ScrollArea className="h-[65vh] pr-4">

                    <div className="space-y-6">




                        {/* Basic Prospect Information */}
                        <div>
                            <h3 className="text-lg font-semibold mb-2">Detalles</h3>
                            <div className="grid grid-cols-2 gap-4">
                                <InfoItem
                                    icon={<UserIcon className="text-blue-500" />}
                                    label="Nombre y Apellido"
                                    value={`${guarants.nombre_completo_garante}`}
                                />
                                <InfoItem icon={<PhoneIcon className="text-green-500" />} label="Teléfono" value={guarants.telefono_garante} />
                                <InfoItem icon={<EnvelopeIcon className="text-red-500" />} label="Email" value={guarants.email_garante} />
                                <InfoItem
                                    icon={<CalendarIcon className="text-orange-500" />}
                                    label="Fecha de Registro"
                                    value={
                                        guarants.fecha_registro_garante
                                            ? format(guarants.fecha_registro_garante, "dd/MM/yyyy")
                                            : "-"
                                    }
                                />
                                <InfoItem
                                    icon={<HomeIcon className="text-indigo-500" />}
                                    label="Dirección de Residencia"
                                    value={guarants.direccion_garante}
                                />

                                <InfoItem icon={<UsersIcon />} label="Relación con Garante" value={guarants.relacion_con_garante ? guarants.relacion_con_garante : "-"} />



                                <div className="mt-4">
                                    <p className="text-sm font-semibold">Nota adicional:</p>
                                    <p className="text-sm text-muted-foreground whitespace-pre-wrap mb-4">{guarants.nota_adicional_garante ? guarants.nota_adicional_garante : "-"}</p>
                                    <InfoItem icon={<ChatBubbleLeftIcon />} label="URL del Recibo" value={guarants.url_recibo_garante} />
                                </div>
                            </div>
                        </div>

                        <Separator />
                        <div>
                            <h3 className="text-lg font-semibold mb-2">Situación Financiera</h3>
                            <div className="grid grid-cols-2 gap-4">
                                <InfoItem
                                    icon={<CurrencyDollarIcon className="text-green-500" />}
                                    label="Ingresos minimos mensuales"
                                    value={<span className="font-semibold text-green-600">{`$${formatNumberWithCommas(guarants.ingresos_minimos_garante)}`}</span>}
                                />
                                <InfoItem
                                    icon={<ClockIcon className="text-orange-500" />}
                                    label="Antigüedad Laboral"
                                    value={guarants.antiguedad_garante}
                                />
                                                                <InfoItem icon={<BriefcaseIcon />} label="Situación Laboral" value={guarants.situacion_garante} />
                            </div>
                        </div>





                    </div>
                </ScrollArea>

                <div className="flex justify-end space-x-2 mt-4">
                    <CustomButton title="Editar" onClick={onEdit} >
                        <PencilSquareIcon className="h-4 w-4" />
                    </CustomButton>

                    <CustomButton variant="secondary" title="Cerrar" onClick={onClose} >
                        <XMarkIcon className="h-4 w-4" />
                    </CustomButton>
                </div>
            </DialogContent>
        </Dialog>
    )
}

const InfoItem: React.FC<{ icon: React.ReactNode; label: string; value: React.ReactNode }> = ({
    icon,
    label,
    value,
}) => (
    <div className="flex items-center space-x-3">
        <div className="flex-shrink-0 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
            {React.cloneElement(icon as React.ReactElement, {
                className: `h-5 w-5 ${(icon as React.ReactElement).props.className || ""}`,
            })}
        </div>
        <div>
            <p className="text-sm font-semibold">{value}</p>
            <p className="text-xs text-muted-foreground">{label}</p>
        </div>
    </div>
)

export default GuarantstModal

