let
    Origen = Excel.CurrentWorkbook(){[Name="Datos"]}[Content],

    // Limpiar espacios y caracteres invisibles
    LimpiarTexto = Table.TransformColumns(
        Origen,
        {
            {"Fecha", each Text.Trim(Text.Clean(Text.From(_))), type text},
            {"Cliente", each Text.Proper(Text.Trim(Text.Clean(Text.From(_)))), type text},
            {"Monto", each Text.Trim(Text.Clean(Text.From(_))), type text}
        }
    ),

    // Convertir fechas interpretando día/mes/año
    ConvertirFecha = Table.TransformColumns(
        LimpiarTexto,
        {
            {
                "Fecha",
                each
                    let
                        Texto = _,
                        FechaConvertida =
                            if Text.Contains(Texto, "abr") then
                                Date.FromText(Texto, [Culture="es-ES"])
                            else if Text.Contains(Texto, "-") then
                                Date.FromText(Texto, [Format="yyyy-MM-dd", Culture="en-US"])
                            else
                                Date.FromText(Texto, [Format="dd/MM/yyyy", Culture="es-ES"])
                    in
                        FechaConvertida,
                type date
            }
        }
    ),

    // Convertir montos a número decimal
    ConvertirMonto = Table.TransformColumns(
        ConvertirFecha,
        {
            {
                "Monto",
                each
                    let
                        Texto = Text.Replace(Text.Replace(_, "$", ""), " ", ""),
                        Numero =
                            if Text.Upper(Texto) = "N/A" or Texto = "" then
                                null
                            else if Text.Contains(Texto, ",") then
                                Number.FromText(Texto, "es-ES")
                            else
                                Number.FromText(Texto, "en-US")
                    in
                        Numero,
                type number
            }
        }
    ),

    // Eliminar filas completamente duplicadas
    QuitarDuplicados = Table.Distinct(ConvertirMonto)

in
    QuitarDuplicados
