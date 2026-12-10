# LabFlow Élite — app adaptada a la base real (Fase 1: lectura)

Base: el archivo "con conexiones reales Supabase" que subiste. La interfaz NO se cambió;
solo se reemplazó la capa de datos.

## Qué hace hoy (Fase 1)
- Inicia sesión con Supabase Auth y toma el rol de `profiles` (jefa/tecnólogo/toma -> laboratorio, médico -> portal médico).
  El superadmin NO entra aquí (no ve datos clínicos).
- Lee datos REALES de la base `labflow-msp` mediante vistas `ui_*` (ya creadas en Supabase).
- Tiempo real activado en exam_requests, tests, samples, appointments, patients, hl7_mensajes, inventory_items, invoices.
- Escrituras BLOQUEADAS a propósito (mensaje "módulo en modo lectura"). Se habilitan módulo por módulo
  agregando la operación a `WRITABLE_OPERATIONS` en src/App.tsx.

## Cómo desplegar
1. Framework: Vite. Variables: VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY (valores en .env.example).
2. Build: `npm run build`, salida: `dist`.
3. Verifica con un usuario real: debe mostrar pacientes, órdenes, citas y facturas.

## Plan por módulos
1. Pacientes  2. Catálogo  3. Agenda  4. Toma de muestras  5. Flujo  6. Equipos/LIS  7. Inventario  8. Facturación  9. Portal médico
