Sub CrearResumen()
    Dim wsV As Worksheet, wsR As Worksheet
    Dim celda As Range
    Dim datos As Variant, res() As Variant
    Dim vZ As Variant, vP As Variant, tmp As Variant
    Dim dZ As Object, dP As Object
    Dim ultFila As Long, i As Long, j As Long
    Dim nZ As Long, nP As Long, f As Long, c As Long
    Dim z As String, p As String, m As Double

    On Error GoTo ErrH
    Application.ScreenUpdating = False

    Set wsV = ThisWorkbook.Worksheets("Ventas")

    ' Última fila con datos (se adapta a la cantidad de filas)
    Set celda = wsV.Range("A:D").Find(What:="*", LookIn:=xlFormulas, _
                SearchOrder:=xlByRows, SearchDirection:=xlPrevious)
    If celda Is Nothing Then GoTo SinDatos
    ultFila = celda.Row
    If ultFila < 2 Then GoTo SinDatos

    ' Cargar todo en memoria (rápido con 20.000+ filas)
    datos = wsV.Range("A1:D" & ultFila).Value2

    Set dZ = CreateObject("Scripting.Dictionary"): dZ.CompareMode = vbTextCompare
    Set dP = CreateObject("Scripting.Dictionary"): dP.CompareMode = vbTextCompare

    ' 1.ª pasada: zonas y productos únicos
    For i = 2 To ultFila
        If Not IsError(datos(i, 2)) And Not IsError(datos(i, 3)) And Not IsError(datos(i, 4)) Then
            z = Trim$(CStr(datos(i, 2)))
            p = Trim$(CStr(datos(i, 3)))
            If Len(z) > 0 And Len(p) > 0 And IsNumeric(datos(i, 4)) Then
                If Not dZ.Exists(z) Then dZ.Add z, 0
                If Not dP.Exists(p) Then dP.Add p, 0
            End If
        End If
    Next i

    nZ = dZ.Count: nP = dP.Count
    If nZ = 0 Or nP = 0 Then GoTo SinDatos

    ' Ordenar zonas alfabéticamente
    vZ = dZ.Keys
    For i = 1 To nZ - 1
        tmp = vZ(i): j = i - 1
        Do While j >= 0
            If StrComp(vZ(j), tmp, vbTextCompare) <= 0 Then Exit Do
            vZ(j + 1) = vZ(j): j = j - 1
        Loop
        vZ(j + 1) = tmp
    Next i

    ' Ordenar productos alfabéticamente
    vP = dP.Keys
    For i = 1 To nP - 1
        tmp = vP(i): j = i - 1
        Do While j >= 0
            If StrComp(vP(j), tmp, vbTextCompare) <= 0 Then Exit Do
            vP(j + 1) = vP(j): j = j - 1
        Loop
        vP(j + 1) = tmp
    Next i

    ' Preparar la matriz de resultados
    ReDim res(1 To nZ + 2, 1 To nP + 2)
    res(1, 1) = "Zona"
    res(1, nP + 2) = "Total"
    res(nZ + 2, 1) = "Total"
    For i = 0 To nZ - 1
        res(i + 2, 1) = vZ(i)
        dZ(vZ(i)) = i + 2          ' fila asignada a la zona
    Next i
    For j = 0 To nP - 1
        res(1, j + 2) = vP(j)
        dP(vP(j)) = j + 2          ' columna asignada al producto
    Next j
    For i = 2 To nZ + 2
        For j = 2 To nP + 2
            res(i, j) = 0#
        Next j
    Next i

    ' 2.ª pasada: acumular montos y totales
    For i = 2 To ultFila
        If Not IsError(datos(i, 2)) And Not IsError(datos(i, 3)) And Not IsError(datos(i, 4)) Then
            z = Trim$(CStr(datos(i, 2)))
            p = Trim$(CStr(datos(i, 3)))
            If Len(z) > 0 And Len(p) > 0 And IsNumeric(datos(i, 4)) Then
                m = CDbl(datos(i, 4))
                f = dZ(z): c = dP(p)
                res(f, c) = res(f, c) + m
                res(f, nP + 2) = res(f, nP + 2) + m
                res(nZ + 2, c) = res(nZ + 2, c) + m
                res(nZ + 2, nP + 2) = res(nZ + 2, nP + 2) + m
            End If
        End If
    Next i

    ' Crear (o reemplazar) la hoja Resumen
    Application.DisplayAlerts = False
    On Error Resume Next
    ThisWorkbook.Worksheets("Resumen").Delete
    On Error GoTo ErrH
    Application.DisplayAlerts = True

    Set wsR = ThisWorkbook.Worksheets.Add(After:=wsV)
    wsR.Name = "Resumen"

    With wsR
        .Range("A1").Resize(nZ + 2, nP + 2).Value = res

        ' Formato de miles
        .Range("B2").Resize(nZ + 1, nP + 1).NumberFormat = "#,##0"

        ' Encabezados
        With .Range("A1").Resize(1, nP + 2)
            .Font.Bold = True
            .Interior.Color = RGB(31, 78, 121)
            .Font.Color = vbWhite
            .HorizontalAlignment = xlCenter
        End With

        ' Fila y columna de totales
        With .Range("A1").Offset(nZ + 1, 0).Resize(1, nP + 2)
            .Font.Bold = True
            .Interior.Color = RGB(221, 235, 247)
            .Borders(xlEdgeTop).LineStyle = xlContinuous
        End With
        With .Range("A1").Offset(1, nP + 1).Resize(nZ + 1, 1)
            .Font.Bold = True
            .Interior.Color = RGB(221, 235, 247)
            .Borders(xlEdgeLeft).LineStyle = xlContinuous
        End With
        .Range("A2").Resize(nZ, 1).Font.Bold = True

        .Range("A1").Resize(nZ + 2, nP + 2).Columns.AutoFit
    End With

    ' Inmovilizar encabezados
    wsR.Activate
    With ActiveWindow
        .FreezePanes = False
        .SplitRow = 1
        .SplitColumn = 1
        .FreezePanes = True
    End With
    wsR.Range("A1").Select

    Application.ScreenUpdating = True
    Exit Sub

SinDatos:
    Application.ScreenUpdating = True
    MsgBox "No se encontraron datos válidos en la hoja «Ventas».", vbExclamation
    Exit Sub

ErrH:
    Application.DisplayAlerts = True
    Application.ScreenUpdating = True
    MsgBox "Error " & Err.Number & ": " & Err.Description, vbCritical
End Sub