import { NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

export async function GET() {
  try {
    const filePath = path.join(process.cwd(), 'data', 'leads.json')

    // Check if file exists
    if (!fs.existsSync(filePath)) {
      return NextResponse.json([])
    }

    const fileContents = fs.readFileSync(filePath, 'utf8')
    const leads = JSON.parse(fileContents)

    return NextResponse.json(leads)
  } catch (error) {
    console.error('Error reading leads:', error)
    return NextResponse.json([])
  }
}
