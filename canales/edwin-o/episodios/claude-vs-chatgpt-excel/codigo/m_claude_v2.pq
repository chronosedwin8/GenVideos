let
    Origen = Excel.CurrentWorkbook(){[Name="Datos"]}[Content],

    // Texto limpio: sin caracteres de control, sin espacios de no separación y sin espacios en los extremos
    ATexto = (v as any) as nullable text =>
        if v = null then null
        else Text.Trim(Text.Clean(Text.Replace(Text.From(v), "#(00A0)", " "))),

    Meses = {"ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"},

    // Admite dd/mm/aaaa, aaaa-mm-dd y "d mmm aaaa" (meses en español)
    ParsearFecha = (v as any) as nullable date =>
        if v = null then null
        else if Value.Is(v, type date) then v
        else if Value.Is(v, type datetime) then DateTime.Date(v)
        else
            let
                s = ATexto(v),
                resultado =
                    try
                        if Text.Contains(s, "/") then
                            let p = Text.Split(s, "/") in
                            #date(Number.From(p{2}), Number.From(p{1}), Number.From(p{0}))
                        else if Text.Contains(s, "-") then
                            let p = Text.Split(s, "-") in
                            #date(Number.From(p{0}), Number.From(p{1}), Number.From(p{2}))
                        else
                            let
                                p = List.Select(Text.Split(s, " "), each _ <> ""),
                                mes = List.PositionOf(Meses, Text.Start(Text.Lower(Text.Remove(p{1}, ".")), 3)) + 1
                            in
                                #date(Number.From(p{2}), mes, Number.From(p{0}))
                    otherwise null
            in
                resultado,

    // Quita espacios sobrantes (también los dobles internos) y aplica nombre propio
    LimpiarCliente = (v as any) as nullable text =>
        if v = null then null
        else
            let
                s = ATexto(v),
                sinDobles = Text.Combine(List.Select(Text.Split(s, " "), each _ <> ""), " ")
            in
                if sinDobles = "" then null else Text.Proper(sinDobles),

    // Formato español: "." = miles, "," = decimales
    ParsearMonto = (v as any) as nullable number =>
        if v = null then null
        else if Value.Is(v, type number) then v
        else
            let
                s = Text.Remove(ATexto(v), {"$", " ", "."}),
                normalizado = Text.Replace(s, ",", ".")
            in
                try Number.FromText(normalizado, "en-US") otherwise null,

    // Devuelve un aviso si el valor original está vacío o no se pudo convertir; null si todo está bien
    Revisar = (v as any, nombre as text, parser as function) as nullable text =>
        let
            s = if v = null then null else ATexto(v)
        in
            if s = null or s = "" then nombre & " vacío"
            else if parser(v) = null then nombre & " no convertido: """ & s & """"
            else null,

    // El aviso se calcula sobre los valores originales, antes de transformarlos
    ConAviso = Table.AddColumn(
        Origen,
        "Aviso",
        each
            let
                avisos = List.RemoveNulls({
                    Revisar([Fecha], "Fecha", ParsearFecha),
                    Revisar([Monto], "Monto", ParsearMonto)
                })
            in
                if List.IsEmpty(avisos) then null else Text.Combine(avisos, "; "),
        type nullable text
    ),

    Limpia = Table.TransformColumns(ConAviso, {
        {"Fecha", ParsearFecha, type date},
        {"Cliente", LimpiarCliente, type text},
        {"Monto", ParsearMonto, type number}
    }),

    // Duplicados según los datos ya limpios (la columna Aviso no interviene)
    SinDuplicados = Table.Distinct(Limpia, {"Fecha", "Cliente", "Monto"})
in
    SinDuplicados