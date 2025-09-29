import { NextResponse } from 'next/server'
import { put } from '@vercel/blob'

export const runtime = 'nodejs'

export async function POST(request: Request) {
  try {
    const form = await request.formData()
    const files = form.getAll('files') as File[]
    console.log('Upload API - Number of files received:', files.length)
    console.log('Upload API - File names:', files.map(f => f.name))
    if (!files || files.length === 0) {
      return NextResponse.json({ error: 'No files uploaded' }, { status: 400 })
    }
    const urls: string[] = []
    for (const file of files) {
      if (!file || typeof file.arrayBuffer !== 'function') continue
      const bytes = await file.arrayBuffer()
      const ext = (file.name?.split('.').pop() || 'bin').toLowerCase()
      const base = cryptoRandomString()
      const filename = `products/${base}.${ext}`
      const { url } = await put(filename, new Blob([bytes]), {
        access: 'public',
        addRandomSuffix: false,
        contentType: file.type || 'application/octet-stream',
      })
      urls.push(url)
      console.log('Uploaded file:', file.name, '->', url)
    }

    console.log('Upload API - Generated URLs:', urls)
    return NextResponse.json({ urls })
  } catch (e) {
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 })
  }
}

function cryptoRandomString(): string {
  const bytes = new Uint8Array(16)
  crypto.getRandomValues(bytes)
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}








