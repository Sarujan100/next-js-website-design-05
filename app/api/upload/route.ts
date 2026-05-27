import { NextRequest, NextResponse } from 'next/server'
import { promises as fs } from 'fs'
import path from 'path'

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData()
    const file = formData.get('file') as File | null

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 })
    }

    // Validate it is indeed a file and has size
    if (typeof file === 'string' || !file.name) {
      return NextResponse.json({ error: 'Invalid file upload' }, { status: 400 })
    }

    // Read the file buffer
    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    // Sanitize filename to avoid folder traversal and make it unique
    const sanitizedOriginalName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_')
    const uniqueFilename = `${Date.now()}-${sanitizedOriginalName}`

    const uploadDir = path.join(process.cwd(), 'public', 'uploads')
    const filePath = path.join(uploadDir, uniqueFilename)

    // Ensure the upload directory exists
    await fs.mkdir(uploadDir, { recursive: true })

    // Save the file to public/uploads
    await fs.writeFile(filePath, buffer)

    // Return the relative URL path that can be served by Next.js
    const publicUrl = `/uploads/${uniqueFilename}`

    return NextResponse.json({
      success: true,
      url: publicUrl,
      name: file.name
    })
  } catch (error: any) {
    console.error('File upload error:', error)
    return NextResponse.json(
      { error: 'Failed to upload file. ' + error.message },
      { status: 500 }
    )
  }
}
