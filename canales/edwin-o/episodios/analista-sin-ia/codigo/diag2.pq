let
    T = "6 abr 2026",
    Pruebas = {
        {"Culture es-ES", try Text.From(Date.FromText(T, [Culture="es-ES"])) otherwise "ERROR"},
        {"Culture es-CO", try Text.From(Date.FromText(T, [Culture="es-CO"])) otherwise "ERROR"},
        {"Culture es-MX", try Text.From(Date.FromText(T, [Culture="es-MX"])) otherwise "ERROR"},
        {"Format d MMM yyyy es-ES", try Text.From(Date.FromText(T, [Format="d MMM yyyy", Culture="es-ES"])) otherwise "ERROR"},
        {"«6 abr. 2026» es-ES", try Text.From(Date.FromText("6 abr. 2026", [Culture="es-ES"])) otherwise "ERROR"},
        {"Format d MMM. yyyy es-ES con punto", try Text.From(Date.FromText(Text.Replace(T, "abr", "abr."), [Format="d MMM. yyyy", Culture="es-ES"])) otherwise "ERROR"},
        {"Reemplazar abr por /04/", try Text.From(Date.FromText(Text.Replace(Text.Replace(T, " abr ", "/04/"), " ", ""), [Format="d/MM/yyyy", Culture="es-ES"])) otherwise "ERROR"}
    },
    Tabla = Table.FromRows(Pruebas, {"Prueba", "Resultado"})
in
    Tabla
