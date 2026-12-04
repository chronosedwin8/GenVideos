import type {EspecEpisodio} from '../../comun/motor-tipos';
import {episodio as formulasConIA} from './formulas-con-ia';
import {episodio as funcionesAhorranHoras} from './funciones-que-ahorran-horas';
import {episodio as pythonAutomatizaExcel} from './python-automatizar-excel';
import {episodio as excelEstaMuerto} from './excel-esta-muerto';
import {episodio as agruparPor} from './agruparpor-excel';
import {episodio as pythonIfElifElse} from './python-if-elif-else';
import {episodio as pythonEnExcel} from './python-en-excel';
import {episodio as erroresComunesExcel} from './errores-comunes-excel';
import {episodio as claudeCodeMovil} from './claude-code-movil';
import {episodio as etiquetasQR} from './etiquetas-qr-excel';
import {episodio as queEsPowerQuery} from './que-es-power-query';
import {episodio as combinarDatosIA} from './combinar-datos-ia';
import {episodio as dueloChatGPTClaude} from './duelo-chatgpt-claude';
import {episodio as probabilidadBinomial} from './probabilidad-binomial';
import {episodio as powerQuery10} from './power-query-10-minutos';
import {episodio as chatGPTEnExcel} from './chatgpt-en-excel';
import {episodio as fSuma} from './funcion-suma';
import {episodio as fPromedio} from './funcion-promedio';
import {episodio as fContar} from './funcion-contar';
import {episodio as fContara} from './funcion-contara';
import {episodio as fSi} from './funcion-si';
import {episodio as fContarSi} from './funcion-contar-si';
import {episodio as fSumarSi} from './funcion-sumar-si';
import {episodio as fBuscarX} from './funcion-buscarx';
import {episodio as fSiError} from './funcion-si-error';
import {episodio as fConcat} from './funcion-concat';
import {episodio as sfChatGPT} from './chatgpt-reemplaza-excel';
import {episodio as sfFalsos} from './excel-resultados-falsos';
import {episodio as sfFormulas} from './adios-formulas-chatgpt';
import {episodio as sfFechas} from './excel-cambia-fechas';
import {episodio as sfAnalista} from './ia-analista-datos';
import {episodio as sfUsasMal} from './usas-mal-excel';
import {episodio as sfRuta} from './excel-python-powerbi';
import {episodio as sfDinero} from './error-excel-dinero';
import {episodio as sfCombinar} from './no-combines-celdas';
import {episodio as sfDinamicas} from './tablas-dinamicas-2027';
import {episodio as sfOcultar} from './ocultar-filas-no-protege';
import {episodio as sfBuscar} from './buscarv-vs-buscarx';
import {episodio as sfDuplicados} from './duplicados-excel';
import {episodio as sfPython} from './python-con-ia';
import {episodio as sfRelleno} from './deja-de-hacer-esto-excel';
import {episodio as sfAnalistaSinIA} from './analista-sin-ia';
import {episodio as sfFiltrar} from './filtrar-unicos-ordenar';
import {episodio as sfPQvsF} from './power-query-vs-formulas';
import {episodio as sfColores} from './formato-condicional-peligro';
import {episodio as sfValidacion} from './controla-los-datos';
import {episodio as sfSheets} from './excel-vs-google-sheets';
import {episodio as sfDesastre} from './archivos-desastre';
import {episodio as sfSinMouse} from './olvidate-del-mouse';
import {episodio as sfVBA} from './vba-esta-muerto';
import {episodio as sfLET} from './nombres-y-let';
import {episodio as sfEmpleo} from './excel-basico-empleo';
import {episodio as sfDashboards} from './dashboards-utiles';
import {episodio as sfBaseDatos} from './excel-no-es-base-datos';
import {episodio as sfAutomatizar} from './procesos-automatizados';
import {episodio as sfCursos} from './fin-cursos-excel';
import {episodio as sfClaude} from './claude-vs-chatgpt-excel';
import {episodio as sf100mil} from './chatgpt-vs-excel-100mil';

/**
 * Episodios hechos con el motor declarativo. Para agregar uno:
 *   1. crea edwin-o/episodios/<slug>.ts que exporte `episodio: EspecEpisodio`
 *   2. impórtalo y agrégalo a la lista de abajo
 *   3. valida con:  npm run validar
 */
export const EPISODIOS: EspecEpisodio[] = [formulasConIA, funcionesAhorranHoras, pythonAutomatizaExcel, excelEstaMuerto, agruparPor, pythonIfElifElse, pythonEnExcel, erroresComunesExcel, claudeCodeMovil, etiquetasQR, queEsPowerQuery, combinarDatosIA, dueloChatGPTClaude, probabilidadBinomial, powerQuery10, chatGPTEnExcel, fSuma, fPromedio, fContar, fContara, fSi, fContarSi, fSumarSi, fBuscarX, fSiError, fConcat, sfChatGPT, sfFalsos, sfFormulas, sfFechas, sfAnalista, sfUsasMal, sfRuta, sfDinero, sf100mil, sfCombinar, sfDinamicas, sfOcultar, sfBuscar, sfDuplicados, sfPython, sfRelleno, sfAnalistaSinIA, sfFiltrar, sfPQvsF, sfColores, sfValidacion, sfSheets, sfDesastre, sfSinMouse, sfVBA, sfLET, sfEmpleo, sfDashboards, sfBaseDatos, sfAutomatizar, sfCursos, sfClaude];
