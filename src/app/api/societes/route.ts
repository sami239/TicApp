import type { NextRequest } from 'next/server'

import { NextResponse } from 'next/server'

import { db } from '@/fake-db/pages/societes/societes'
import { cleanPhoneNumbers, generateSocieteId, validateSociete } from '@/utils/societeUtils'
import type { SocieteType, ApiResponse } from '@/types/pages/societeTypes'

// GET /api/societes - Get all societes with pagination and filters
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const search = searchParams.get('search')
    const pays = searchParams.get('pays')
    const ville = searchParams.get('ville')
    const sort = searchParams.get('sort') || 'nom_comm'

    // Filter data
    let filteredData = [...db]

    if (search) {
      const searchLower = search.toLowerCase()

      filteredData = filteredData.filter(
        societe =>
          societe.nom_comm?.toLowerCase().includes(searchLower) ||
          societe.activite_comm?.toLowerCase().includes(searchLower) ||
          societe.email?.toLowerCase().includes(searchLower)
      )
    }

    if (pays) {
      filteredData = filteredData.filter(societe => societe.pays?.toLowerCase().includes(pays.toLowerCase()))
    }

    if (ville) {
      filteredData = filteredData.filter(societe => societe.ville?.toLowerCase().includes(ville.toLowerCase()))
    }

    // Sort data
    filteredData.sort((a, b) => {
      const aValue = (a[sort as keyof SocieteType] as string) || ''
      const bValue = (b[sort as keyof SocieteType] as string) || ''

      return aValue.localeCompare(bValue)
    })

    // Paginate
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedData = filteredData.slice(startIndex, endIndex)

    const response: ApiResponse<SocieteType[]> = {
      success: true,
      message: 'Sociétés récupérées avec succès',
      data: paginatedData,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(filteredData.length / limit),
        totalItems: filteredData.length,
        itemsPerPage: limit
      }
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error fetching societes:', error)

    return NextResponse.json(
      {
        success: false,
        message: 'Erreur lors de la récupération des sociétés',
        error: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

// POST /api/societes - Create new societe
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Clean phone numbers
    const cleanedData = cleanPhoneNumbers(body)

    // Validate data
    const { isValid, errors } = validateSociete(cleanedData)

    if (!isValid) {
      const response: ApiResponse<never> = {
        success: false,
        message: 'Erreurs de validation',
        errors
      }

      return NextResponse.json(response, { status: 400 })
    }

    // Generate new ID
    const newSociete: SocieteType = {
      ...cleanedData,
      _id: generateSocieteId(),
      id: generateSocieteId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    } as SocieteType

    // Add to database (in real app, save to actual database)
    db.push(newSociete)

    const response: ApiResponse<SocieteType> = {
      success: true,
      message: 'Société créée avec succès',
      data: newSociete
    }

    return NextResponse.json(response, { status: 201 })
  } catch (error) {
    console.error('Error creating societe:', error)

    return NextResponse.json(
      {
        success: false,
        message: 'Erreur lors de la création de la société',
        error: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}
