let
    Pruebas = {"03/04/2026", "2026-04-05", "6 abr 2026", "04/07/2026", "1.050", "2.300", "320,75", "1.200,50"},
    Fila = (t as text) => [
        Texto = t,
        Fecha_es_ES = try Text.From(Date.FromText(t, [Culture="es-ES"])) otherwise "ERROR",
        Fecha_ddMMyyyy = try Text.From(Date.FromText(t, [Format="dd/MM/yyyy", Culture="es-ES"])) otherwise "ERROR",
        Fecha_ISO = try Text.From(Date.FromText(t, [Format="yyyy-MM-dd", Culture="en-US"])) otherwise "ERROR",
        Num_enUS = try Text.From(Number.FromText(t, "en-US")) otherwise "ERROR",
        Num_esES = try Text.From(Number.FromText(t, "es-ES")) otherwise "ERROR"
    ],
    Tabla = Table.FromRecords(List.Transform(Pruebas, Fila))
in
    Tabla
