// ---------------------------------------------------------------------------
// Precios de PlacePos.
//
// Estos son los DOS únicos números escritos a mano de toda la sección: todo lo
// demás (ahorro, equivalente mensual, porcentaje, meses gratis, costo diario)
// se deriva de aquí en `$lib/utils/pricing`. Para cambiar de precio se toca
// este archivo y nada más.
//
// Pesos colombianos, por negocio. Cada sucursal adicional se cotiza aparte:
// el producto cobra la sede extra como addon, y prometer "sucursales
// ilimitadas" aquí sería una promesa que la app no cumple.
// ---------------------------------------------------------------------------

export const PRICING = {
    currency: 'COP',
    /** Días de prueba al registrarse. Espejo de `SUBSCRIPTION_TRIAL_DAYS` en pos_api. */
    trial_days: 10,
    monthly_price: 50_000,
    annual_price: 400_000
};

export type PlanId = 'monthly' | 'annual';

export interface PlanFeature {
    /** `check` = beneficio; `alert` = el costo de quedarse en el plan mensual. */
    icon: 'check' | 'alert';
    text: string;
}

export interface Plan {
    id: PlanId;
    name: string;
    /** Una línea que dice para quién es. Ayuda a que el cliente se ubique solo. */
    kicker: string;
    /** Cifra grande de la tarjeta. */
    price: string;
    /** Unidad bajo la cifra: "al mes". */
    period: string;
    /** Lo que se cobra de verdad en cada ciclo, dicho sin ambigüedad. */
    billing_note: string;
    /** Precio tachado, solo en el plan que ahorra. */
    strikethrough?: string;
    /** Sello sobre la tarjeta destacada. */
    badge?: string;
    features: PlanFeature[];
    cta: string;
    /** La tarjeta a la que se quiere llevar al cliente: borde vivo y elevación. */
    highlighted: boolean;
}

// ---------------------------------------------------------------------------
// Niveles (decisión del 6-nov-2026).
//
// Esencial es el ÚNICO que se compra en línea (Mensual/Anual de arriba, cobro
// Wompi en pos_api). Facturador y Pro llevan facturación electrónica DIAN y el
// agente de ventas, que activa el equipo de soporte: se COTIZAN. Publicar un
// precio que el cobro no conoce sería una promesa que la app no cumple.
// ---------------------------------------------------------------------------
export type TierId = 'esencial' | 'facturador' | 'pro';

export interface Tier {
    id: TierId;
    name: string;
    /** Para quién es, en una línea. */
    kicker: string;
    /** `true` = precio publicado (Esencial); `false` = se cotiza. */
    priced: boolean;
    /** Lo que incluye además del nivel anterior. */
    includes: string[];
    /** Texto de la línea "todo lo de…" (null en el primer nivel). */
    inherits: string | null;
    cta: string;
    /** Sello sobre la tarjeta destacada. */
    badge?: string;
    highlighted: boolean;
}
