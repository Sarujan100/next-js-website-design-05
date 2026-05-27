import { NextRequest, NextResponse } from 'next/server'
import { promises as fs } from 'fs'
import path from 'path'
import { revalidatePath } from 'next/cache'

const getFilePath = () => path.join(process.cwd(), 'data', 'site-data.json')

export async function GET() {
  try {
    const filePath = getFilePath()
    const fileContent = await fs.readFile(filePath, 'utf8')
    const data = JSON.parse(fileContent)
    return NextResponse.json(data)
  } catch (error: any) {
    console.error('Failed to read site data:', error)
    return NextResponse.json(
      { error: 'Failed to load site data. ' + error.message },
      { status: 500 }
    )
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Invalid data format' }, { status: 400 })
    }

    const filePath = getFilePath()

    // Ensure directory exists
    await fs.mkdir(path.dirname(filePath), { recursive: true })

    // Write file pretty-printed
    await fs.writeFile(filePath, JSON.stringify(body, null, 2), 'utf8')

    // Force Next.js to purge cache for the homepage, ensuring live reload
    revalidatePath('/')

    return NextResponse.json({ success: true, message: 'Site data saved successfully!' })
  } catch (error: any) {
    console.error('Failed to save site data:', error)
    return NextResponse.json(
      { error: 'Failed to save site data. ' + error.message },
      { status: 500 }
    )
  }
}
