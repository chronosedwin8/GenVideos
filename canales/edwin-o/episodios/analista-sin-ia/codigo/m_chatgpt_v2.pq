let
    Origen = Excel.CurrentWorkbook(){[Name="Datos"]}[Content],

    // Limpiar textos
    LimpiarTexto = Table.TransformColumns(
        Origen,
        {
            {"Fecha", each if _ = null then null else Text.Trim(Text.Clean(Text.From(_))), type text},
            {"Cliente", each if _ = null then null else Text.Proper(Text.Trim(Text.Clean(Text.From(_)))), type text},
            {"Monto", each if _ = null then null else Text.Trim(Text.Clean(Text.From(_))), type text}
        }
    ),

    // Convertir fechas según su formato
    ConvertirFecha = Table.TransformColumns(
        LimpiarTexto,
        {
            {
                "Fecha",
                each
                    let
                        Texto = _,
                        Fecha =
                            if Texto = null or Texto = "" then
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
                                try Date.FromText(
                                    Texto,
                                    [Culture="es-ES"]
                                ) otherwise null
                    in
                        Fecha,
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
                        Texto = if _ = null then "" else Text.Replace(Text.Replace(Text.Trim(_), "$", ""), " ", ""),
                        Numero =
                            if Texto = "" or Text.Upper(Texto) = "N/A" then
                                null
                            else
                                try Number.FromText(Texto, "es-ES") otherwise null
                    in
                        Numero,
                type number
            }
        }
    ),

    // Eliminar filas duplicadas
    QuitarDuplicados = Table.Distinct(ConvertirMonto)

in
    QuitarDuplicados
