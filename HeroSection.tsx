import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Важива SMP - Minecraft Server',
    short_name: 'Важива SMP',
    description: 'Приєднуйтесь до нашої спільноти та створюйте незабутні пригоди разом!',
    start_url: '/',
    display: 'standalone',
    background_color: '#1a0f08',
    theme_color: '#fbbf24',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
  };
}
