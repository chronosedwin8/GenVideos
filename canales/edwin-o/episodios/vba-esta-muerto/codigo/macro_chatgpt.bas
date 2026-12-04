Sub CrearResumen()

    Dim wsDatos As Worksheet, wsResumen As Worksheet
    Dim ultimaFila As Long
    Dim datos As Variant
    Dim zonas As Object, productos As Object
    Dim totales As Object
    Dim i As Long, j As Long
    Dim zona As String, producto As String
    Dim monto As Double
    Dim clave As String
    Dim fila As Long, columna As Long
    Dim claveZona As Variant, claveProducto As Variant
    Dim totalGeneral As Double
    Dim totalZona As Double, totalProducto As Double

    Application.ScreenUpdating = False
    Application.DisplayAlerts = False

    Set wsDatos = ThisWorkbook.Worksheets("Ventas")

    ' Determinar última fila con datos
    ultimaFila = wsDatos.Cells(wsDatos.Rows.Count, "A").End(xlUp).Row

    If ultimaFila < 2 Then
        MsgBox "No hay datos para procesar.", vbExclamation
        GoTo Salida
    End If

    ' Crear o reemplazar hoja Resumen
    On Error Resume Next
    ThisWorkbook.Worksheets("Resumen").Delete
    On Error GoTo 0

    Set wsResumen = ThisWorkbook.Worksheets.Add
    wsResumen.Name = "Resumen"

    ' Leer datos
    datos = wsDatos.Range("A1:D" & ultimaFila).Value

    Set zonas = CreateObject("Scripting.Dictionary")
    Set productos = CreateObject("Scripting.Dictionary")
    Set totales = CreateObject("Scripting.Dictionary")

    ' Recopilar zonas, productos y sumar montos
    For i = 2 To UBound(datos, 1)

        zona = Trim(CStr(datos(i, 2)))
        producto = Trim(CStr(datos(i, 3)))

        If zona <> "" And producto <> "" Then

            If IsNumeric(datos(i, 4)) And Not IsEmpty(datos(i, 4)) Then
                monto = CDbl(datos(i, 4))
            Else
                monto = 0
            End If

            If Not zonas.Exists(zona) Then zonas.Add zona, zonas.Count + 1
            If Not productos.Exists(producto) Then productos.Add producto, productos.Count + 1

            clave = zona & Chr(30) & producto

            If totales.Exists(clave) Then
                totales(clave) = totales(clave) + monto
            Else
                totales.Add clave, monto
            End If

        End If

    Next i

    If zonas.Count = 0 Or productos.Count = 0 Then
        MsgBox "No se encontraron zonas y productos válidos.", vbExclamation
        GoTo Salida
    End If

    ' Encabezados
    wsResumen.Cells(1, 1).Value = "Zona"

    For Each claveProducto In productos.Keys
        columna = productos(claveProducto) + 1
        wsResumen.Cells(1, columna).Value = claveProducto
    Next claveProducto

    wsResumen.Cells(1, productos.Count + 2).Value = "Total"

    ' Filas y valores
    For Each claveZona In zonas.Keys

        fila = zonas(claveZona) + 1
        wsResumen.Cells(fila, 1).Value = claveZona

        totalZona = 0

        For Each claveProducto In productos.Keys

            columna = productos(claveProducto) + 1
            clave = claveZona & Chr(30) & claveProducto

            If totales.Exists(clave) Then
                monto = totales(clave)
            Else
                monto = 0
            End If

            wsResumen.Cells(fila, columna).Value = monto
            totalZona = totalZona + monto

        Next claveProducto

        wsResumen.Cells(fila, productos.Count + 2).Value = totalZona

    Next claveZona

    ' Totales por producto
    fila = zonas.Count + 2
    wsResumen.Cells(fila, 1).Value = "Total"

    totalGeneral = 0

    For Each claveProducto In productos.Keys

        columna = productos(claveProducto) + 1
        totalProducto = 0

        For i = 2 To zonas.Count + 1
            totalProducto = totalProducto + wsResumen.Cells(i, columna).Value
        Next i

        wsResumen.Cells(fila, columna).Value = totalProducto
        totalGeneral = totalGeneral + totalProducto

    Next claveProducto

    wsResumen.Cells(fila, productos.Count + 2).Value = totalGeneral

    ' Formato
    With wsResumen
        .Range(.Cells(1, 1), .Cells(fila, productos.Count + 2)).NumberFormat = "#,##0"
        .Range(.Cells(1, 1), .Cells(1, productos.Count + 2)).Font.Bold = True
        .Range(.Cells(fila, 1), .Cells(fila, productos.Count + 2)).Font.Bold = True
        .Range(.Cells(1, 1), .Cells(fila, 1)).Font.Bold = True
        .Range(.Cells(1, 1), .Cells(fila, productos.Count + 2)).Borders.LineStyle = xlContinuous
        .Columns.AutoFit
    End With

    MsgBox "Resumen creado correctamente.", vbInformation

Salida:
    Application.DisplayAlerts = True
    Application.ScreenUpdating = True

End Sub