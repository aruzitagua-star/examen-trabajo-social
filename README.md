# Examen Interactivo - Trabajo Social

Examen final interactivo sobre Estado, Participación Ciudadana y Trabajo Social, contextualizado en Zaragoza, Antioquia - Bajo Cauca.

## Características

- 📝 **50 preguntas** de opción múltiple
- 🔊 **Audio por pregunta** - Accesibilidad con síntesis de voz
- 📊 **Barra de progreso** - Visualización del avance
- 🎯 **Navegación intuitiva** - Navega entre preguntas fácilmente
- ✅ **Calificación automática** - Resultados instantáneos al finalizar
- 📱 **Diseño responsivo** - Funciona en todos los dispositivos
- 🎨 **Interfaz moderna** - Diseño atractivo con Tailwind CSS

## Tecnologías

- **Next.js 16** - Framework de React
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Estilos utilitarios
- **shadcn/ui** - Componentes de interfaz

## Instalación

```bash
# Clonar el repositorio
git clone https://github.com/TU_USUARIO/examen-trabajo-social.git

# Entrar al directorio
cd examen-trabajo-social

# Instalar dependencias
npm install
# o
bun install

# Ejecutar en desarrollo
npm run dev
# o
bun run dev
```

## Despliegue en Vercel

1. Sube el proyecto a GitHub
2. Ve a [vercel.com](https://vercel.com)
3. Importa tu repositorio
4. Haz clic en "Deploy"

## Estructura del Proyecto

```
examen-trabajo-social/
├── src/
│   ├── app/
│   │   └── page.tsx          # Página principal del examen
│   ├── components/
│   │   └── ui/               # Componentes shadcn/ui
│   ├── data/
│   │   └── questions.ts      # Preguntas del examen
│   └── lib/
│       └── utils.ts          # Utilidades
├── public/                   # Archivos estáticos
├── package.json
└── tailwind.config.ts
```

## Licencia

MIT
