let
    Origen = Excel.CurrentWorkbook(){[Name="Datos"]}[Content],

    // Limpiar espacios y caracteres invisibles
    LimpiarTexto = Table.TransformColumns(
        Origen,
        {
            {"Fecha", each if _ = null then null else Text.Trim(Text.Clean(Text.From(_))), type text},
            {"Cliente", each if _ = null then null else Text.Proper(Text.Trim(Text.Clean(Text.From(_)))), type text},
            {"Monto", each if _ = null then null else Text.Trim(Text.Clean(Text.From(_))), type text}
        }
    ),

    // Guardar los textos originales para validar conversiones
    AgregarFechaOriginal = Table.DuplicateColumn(
        LimpiarTexto, "Fecha", "Fecha_Original"
    ),

    AgregarMontoOriginal = Table.DuplicateColumn(
        AgregarFechaOriginal, "Monto", "Monto_Original"
    ),

    // Función para convertir fechas
    FuncionFecha = (Valor as nullable text) as nullable date =>
        let
            Texto = if Valor = null then "" else Text.Trim(Valor),

            Resultado =
                if Texto = "" then
                    null
                else if Text.Contains(Texto, "-") then
                    try Date.FromText(
                        Texto,
                        [Format="yyyy-MM-dd", Culture="en-US"]
                    ) otherwise null
                else if Text.Contains(Texto, "/") then
                    try Date.FromText(
                        Texto,
                        [Format="dd/MM/yyyy", Culture="es-ES"]
                    ) otherwise null
                else
                    // Arreglo del analista: Power Query en español espera la abreviatura con punto («6 abr. 2026»)
                    let
                        Partes = Text.Split(Texto, " "),
                        ConPunto = if List.Count(Partes) = 3 and not Text.EndsWith(Partes{1}, ".")
                                   then Partes{0} & " " & Partes{1} & ". " & Partes{2} else Texto
                    in
                        try Date.FromText(ConPunto, [Culture="es-ES"]) otherwise null
        in
            Resultado,

    // Función para convertir montos
    FuncionMonto = (Valor as nullable text) as nullable number =>
        let
            Texto = if Valor = null then "" else
                Text.Replace(
                    Text.Replace(Text.Trim(Valor), "$", ""),
                    " ",
                    ""
                ),

            Resultado =
                if Texto = "" or Text.Upper(Texto) = "N/A" then
                    null
                else
                    try Number.FromText(Texto, "es-ES") otherwise null
        in
            Resultado,

    // Convertir fechas
    ConvertirFecha = Table.TransformColumns(
        AgregarMontoOriginal,
        {
            {
                "Fecha",
                each FuncionFecha(_),
                type date
            }
        }
    ),

    // Convertir montos
    ConvertirMonto = Table.TransformColumns(
        ConvertirFecha,
        {
            {
                "Monto",
                each FuncionMonto(_),
                type number
            }
        }
    ),

    // Agregar columna de observaciones
    AgregarObservaciones = Table.AddColumn(
        ConvertirMonto,
        "Observaciones",
        each
            let
                ErrorFecha =
                    if [Fecha_Original] = null
                        or Text.Trim([Fecha_Original]) = "" then
                        "Fecha vacía"
                    else if [Fecha] = null then
                        "Fecha no convertible"
                    else
                        null,

                ErrorMonto =
                    if [Monto_Original] = null
                        or Text.Trim([Monto_Original]) = "" then
                        "Monto vacío"
                    else if Text.Upper(Text.Trim([Monto_Original])) = "N/A" then
                        "Monto no disponible (N/A)"
                    else if [Monto] = null then
                        "Monto no convertible"
                    else
                        null,

                Errores = List.RemoveNulls(
                    {ErrorFecha, ErrorMonto}
                )
            in
                if List.IsEmpty(Errores) then
                    "OK"
                else
                    Text.Combine(Errores, " | "),
        type text
    ),

    // Eliminar columnas auxiliares
    QuitarAuxiliares = Table.RemoveColumns(
        AgregarObservaciones,
        {"Fecha_Original", "Monto_Original"}
    ),

    // Eliminar filas duplicadas
    QuitarDuplicados = Table.Distinct(QuitarAuxiliares)

in
    QuitarDuplicados
