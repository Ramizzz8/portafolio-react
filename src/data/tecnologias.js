// Única lista de tecnologías del portafolio: todo lo usado de verdad en los proyectos y en su despliegue.
// La leen la sección "Stack tecnológico" y el contador de "Sobre mí".
// `categoria` es la clave de t.skills.categories; `icono` es un icono de Simple Icons (CC0) o uno propio.
import {
  siApache, siCaddy, siClaudecode, siCloudflare, siCss, siDocker, siFlask, siGit, siGithubactions, siHtml5, siHuggingface,
  siFastapi, siJavascript, siLinux, siMysql, siOllama, siPhp, siPython, siReact, siSqlite, siTailwindcss, siThreedotjs, siVite,
} from './logos'

// Iconos propios (24×24) para lo que no tiene logo de marca
const propio = (svg, hex) => ({ svg, hex })
// Hermes Agent no tiene logo en Simple Icons: ala del mensajero de los dioses
const iconoHermes = propio('<path d="M2 7c4 0 8 1.5 10 5-3-1.2-6-1.4-8.5-1C5 9.3 3.7 8 2 7zm1.5 5.5c3.2-.4 6.6.2 9 2-2.6-.4-5.2 0-7.3.9-.4-1-1-2-1.7-2.9zm2.6 4.4c2.3-.6 4.8-.5 7 .6-1.8.2-3.6.9-5 2-.6-1-1.3-1.9-2-2.6zM14 12.3c1.4-2.6 4-4.4 8-5.3-1.2 2.1-2.4 3.6-4 4.4l-4 .9z"/>', '7C5CFF')
// Codex (OpenAI) no tiene logo en Simple Icons: terminal con el cursor
const iconoCodex = propio('<path d="M4 3h16a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm0 2v14h16V5H4zm2.3 3.7 1.4-1.4L12.4 12l-4.7 4.7-1.4-1.4L9.6 12 6.3 8.7zM12 15h6v2h-6v-2z"/>', '000000')
const iconoChroma = propio('<circle cx="8" cy="14" r="5.5" opacity=".75"/><circle cx="16" cy="14" r="5.5" opacity=".75"/><circle cx="12" cy="7.5" r="5.5" opacity=".75"/>', 'FF6446')

export const tecnologias = [
  { nombre: 'HTML', categoria: 'frontend', icono: siHtml5 },
  { nombre: 'CSS', categoria: 'frontend', icono: siCss },
  { nombre: 'JavaScript', categoria: 'frontend', icono: siJavascript },
  { nombre: 'React', categoria: 'frontend', icono: siReact },
  { nombre: 'Tailwind CSS', categoria: 'frontend', icono: siTailwindcss },
  { nombre: 'Vite', categoria: 'frontend', icono: siVite },
  { nombre: 'Three.js', categoria: 'frontend', icono: siThreedotjs },

  { nombre: 'Python', categoria: 'backend', icono: siPython },
  { nombre: 'Flask', categoria: 'backend', icono: siFlask },
  { nombre: 'FastAPI', categoria: 'backend', icono: siFastapi },
  { nombre: 'PHP', categoria: 'backend', icono: siPhp },
  { nombre: 'MySQL', categoria: 'backend', icono: siMysql },
  { nombre: 'SQLite', categoria: 'backend', icono: siSqlite },

  { nombre: 'Ollama', categoria: 'ia', icono: siOllama },
  { nombre: 'ChromaDB', categoria: 'ia', icono: iconoChroma },
  { nombre: 'Hugging Face', categoria: 'ia', icono: siHuggingface },
  { nombre: 'Claude Code', categoria: 'ia', icono: siClaudecode },
  { nombre: 'Codex', categoria: 'ia', icono: iconoCodex },
  { nombre: 'Hermes Agent', categoria: 'ia', icono: iconoHermes },

  { nombre: 'Docker', categoria: 'despliegue', icono: siDocker },
  { nombre: 'Caddy', categoria: 'despliegue', icono: siCaddy },
  { nombre: 'Apache', categoria: 'despliegue', icono: siApache },
  { nombre: 'Linux', categoria: 'despliegue', icono: siLinux },
  { nombre: 'GitHub Actions', categoria: 'despliegue', icono: siGithubactions },
  { nombre: 'Cloudflare', categoria: 'despliegue', icono: siCloudflare },
  { nombre: 'Git', categoria: 'despliegue', icono: siGit },
]

export const categoriasTecnologia = ['frontend', 'backend', 'ia', 'despliegue']
