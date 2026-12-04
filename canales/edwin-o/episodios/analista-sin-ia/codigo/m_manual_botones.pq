// Lo que genera el editor de Power Query al hacerlo con botones (sin IA):
// Recortar · Poner En Mayúsculas Cada Palabra · Reemplazar "$" y "N/A" · Cambiar tipo usando la configuración regional (es-ES) · Quitar duplicados
let
    Origen = Excel.CurrentWorkbook(){[Name="Datos"]}[Content],
    Recortado = Table.TransformColumns(Origen, {{"Fecha", Text.Trim, type text}, {"Cliente", Text.Trim, type text}, {"Monto", Text.Trim, type text}}),
    Mayusculas = Table.TransformColumns(Recortado, {{"Cliente", Text.Proper, type text}}),
    SinPesos = Table.ReplaceValue(Mayusculas, "$", "", Replacer.ReplaceText, {"Monto"}),
    SinNA = Table.ReplaceValue(SinPesos, "N/A", null, Replacer.ReplaceValue, {"Monto"}),
    TipoRegional = Table.TransformColumnTypes(SinNA, {{"Fecha", type date}, {"Monto", type number}}, "es-ES"),
    SinDuplicados = Table.Distinct(TipoRegional)
in
    SinDuplicados
