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

    // Formato español: "." = miles, "," = decimales. Valores no numéricos (p. ej. N/A) quedan en null
    ParsearMonto = (v as any) as nullable number =>
        if v = null then null
        else if Value.Is(v, type number) then v
        else
            let
                s = Text.Remove(ATexto(v), {"$", " ", "."}),
                normalizado = Text.Replace(s, ",", ".")
            in
                try Number.FromText(normalizado, "en-US") otherwise null,

    Limpia = Table.TransformColumns(Origen, {
        {"Fecha", ParsearFecha, type date},
        {"Cliente", LimpiarCliente, type text},
        {"Monto", ParsearMonto, type number}
    }),

    SinDuplicados = Table.Distinct(Limpia)
in
    SinDuplicados