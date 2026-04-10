import type { MetadataRoute } from 'next'
 
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Kavexa App',
    short_name: 'Kavexa App',
    description: 'Kavexa App',
    start_url: '/',
    display: 'standalone',
    background_color: '#fff',
    theme_color: '#fff',
    icons: [
      {
        src: '../public/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
  }
}