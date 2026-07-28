# Gestor de Gastos (CLI)

Aplicación de consola escrita en TypeScript para registrar gastos y consultar totales, con persistencia en un archivo `gastos.json` local.

## Instalación

```bash
npm install
npm run build
```

## Uso

Durante desarrollo (sin compilar), puedes usar:

```bash
npm run dev -- <comando> [opciones]
```

O tras compilar (`npm run build`):

```bash
npm start -- <comando> [opciones]
# o, si enlazas el bin globalmente:
gastos <comando> [opciones]
```

### Comandos disponibles

**Agregar un gasto**
```bash
npm run dev -- add "Supermercado" 45.50 -c Alimentación
npm run dev -- agregar "Netflix" 12.99 --categoria Suscripciones
```
Si no se indica `-c/--categoria`, se usa "General" por defecto.

**Listar gastos**
```bash
npm run dev -- list
npm run dev -- list -c Alimentación
```

**Ver el total**
```bash
npm run dev -- total
npm run dev -- total -c Suscripciones
```

**Resumen por categoría**
```bash
npm run dev -- categorias
```

**Eliminar un gasto por ID**
```bash
npm run dev -- delete 3
```

**Ayuda**
```bash
npm run dev -- --help
npm run dev -- add --help
```

## Estructura del proyecto

```
gestor-gastos/
├── src/
│   ├── index.ts     # CLI y definición de comandos
│   ├── storage.ts   # Lectura/escritura de gastos.json
│   └── types.ts     # Interfaz Gasto
├── package.json
├── tsconfig.json
└── gastos.json      # Se crea automáticamente al agregar el primer gasto
```

## Notas

- Los datos se guardan en `gastos.json` en el directorio desde donde ejecutes el comando.
- Los montos se validan: deben ser números positivos.
- Cada gasto guarda automáticamente la fecha y hora de registro.
